# Happiology+ — Annotated Source Guide

This document explains the project's actual source code for school-review purposes. It does not replace or modify the application. The runnable application consists of `index.html` and the `script.js` file it loads.

## Project structure

- `index.html` — layout, styling, page content, sandwich menu, form, and calendar.
- `script.js` — the JavaScript loaded by `index.html`; it handles menu navigation, form submission, and calendar history.
- Browser `localStorage` — the only persistence mechanism. Entries remain in the browser under the key `happiologyEntries`; there is no server or database.

## 1. Document setup and interface structure

The HTML document begins with standard metadata: character encoding, responsive viewport settings, and the page title. The entire presentation is styled by CSS embedded in the `<head>`.

The CSS defines:

- four color variables for the background, card, text, and accent palette;
- global margin, padding, box sizing, and the font family;
- the header, navigation, hero, card, form, emotion choices, button, and footer
  layout;
- the emoji choice cards' subtle hover glow and visible keyboard-focus style;
- a centered, responsive, column-based page.

The `<body>` contains five main application views:

1. `tracker-view` — the daily check-in form.
2. `signin-view` — the backend connection status placeholder, initially hidden.
3. `calendar-view` — saved-entry history, initially hidden.
4. `importance-view` — explanatory page content, initially hidden.
5. `subscriptions-view` — a static Standard/Premium plan comparison, initially hidden.

Each view is a `<main class="view-container">`. Inline HTML styles hide the non-home views initially. The footer is displayed below the main content.

## 2. Sandwich menu and navigation

The header contains a sandwich-menu button (`menuToggle`) and a navigation panel
(`main-menu`). `script.js` is loaded at the end of the document and registers
its handlers after the DOM is ready:

```javascript
document.addEventListener("DOMContentLoaded", () => {
    // Remaining application logic
});
```

This wait ensures that elements such as `dailyForm`, `calendarFilter`, and the view containers exist before JavaScript tries to find or change them.

The menu button toggles the panel's `hidden` state and updates its
`aria-expanded` and `aria-label` attributes. Pressing Escape closes an open
menu and returns keyboard focus to the button.

The script selects the menu links and logo:

```javascript
const navTabs = document.querySelectorAll(".nav-item, .logo");
const views = document.querySelectorAll(".view-container");
```

The menu routes its links as follows:

- **Home** shows `tracker-view`.
- **SignIn** shows `signin-view` and its message, “Connection to backend work in progress, try after some time”. It does not contact a backend.
- **About** shows `importance-view`.
- **More** shows `calendar-view`.
- **Subscriptions** shows `subscriptions-view`, a display-only comparison of the two proposed plans.
- The Happiology+ logo also returns to `tracker-view`.

For each link, the click handler:

1. Calls `preventDefault()` to stop the link from performing normal navigation.
2. Reads the clicked element's `data-target` attribute.
3. Hides every view container by setting `display: none`.
4. Shows the view with that ID by setting `display: flex`.
5. Updates the active menu item.
6. Closes the menu.
7. Calls `loadCalendarHistory()` when the selected view is the calendar.

The logo can switch to the tracker but is not marked as an active menu item. A
defensive check verifies that a target view exists before changing its style.

The subscription view is static HTML and CSS. Standard is displayed as free;
Premium shows proposed pricing of $4.99/month and planned reminders and
intelligent, non-diagnostic summaries of self-reported well-being trends.
There are no purchase controls, payment processing, reminder scheduling, or
summary-generation behavior.

## 3. Daily check-in form

The tracker form is the element `dailyForm`. It contains:

- `emotion` — a required radio group with four labeled options: Happy 😊,
  Calm 😌, Stressed 😟, and Sad 😢; the selected label and emoji are stored
  together;
- `gratitude` — a text area for grateful reflections;
- `recognition` — a text input for human connection;
- `flow` — a text input for a flow-state activity;
- `screenFree` — a checkbox for an offline break;
- `resetNote` — a text input for the offline activity.

The emotion choices are radio inputs inside a `<fieldset>` with a `<legend>`,
so assistive technology announces them as one question. The labels look like
buttons; hovering adds a subtle blue glow, and keyboard focus receives a clear
outline.

The submit handler begins by preventing normal form submission:

```javascript
event.preventDefault();
```

The browser first enforces the required radio selection. The handler then reads
the selected emotion, trims whitespace from the three required text values,
and reads the checkbox as a Boolean:

```javascript
const selectedEmotion = form.querySelector('input[name="emotion"]:checked');
const emotion = selectedEmotion ? selectedEmotion.value : "";
const gratitude = document.getElementById("gratitude").value.trim();
const recognition = document.getElementById("recognition").value.trim();
const flow = document.getElementById("flow").value.trim();
const screenFree = document.getElementById("screenFree").checked;
const resetNote = document.getElementById("resetNote").value.trim();
```

### Required-field validation

If the emotion is missing or any of gratitude, recognition, or flow is empty
after trimming, the handler shows an alert and returns without saving:

```javascript
if (!emotion || !gratitude || !recognition || !flow) {
    alert("Please choose your current emotion and fill out the gratitude, human connection, and flow state fields before saving!");
    return;
}
```

The screen-free checkbox and reset-note text are optional. An empty reset note
is converted to `"None recorded"` in the saved entry.

### Date and entry creation

The handler creates two representations of the current date:

- `rawDate` comes from `now.toISOString().split("T")[0]` and uses the ISO string's UTC date in `YYYY-MM-DD` form.
- `dateFormatted` uses `toLocaleDateString("en-US", ...)` to create text such as `"Dec 13, 2026"`.

The entry object stores exactly these date values and the entered check-in fields:

```javascript
const newEntry = {
    rawDate,
    dateFormatted,
    emotion,
    gratitude,
    recognition,
    flow,
    screenFree,
    resetNote: resetNote || "None recorded"
};
```

No separate ID or random key is generated.

### Browser storage

The script reads the existing list from `localStorage`:

```javascript
const entries = JSON.parse(localStorage.getItem("happiologyEntries")) || [];
```

Because `localStorage` stores strings, `JSON.parse` converts the saved JSON back into an array. If no saved value exists, the empty-array fallback is used.

The new entry is inserted at the start of the array, keeping newest entries first:

```javascript
entries.unshift(newEntry);
localStorage.setItem("happiologyEntries", JSON.stringify(entries));
```

The script then shows a success alert and calls `form.reset()` to clear the form controls.

## 4. Calendar and history logic

The script obtains references to:

- `calendarFilter` — a native date input;
- `showAllBtn` — a button that clears filtering;
- `calendarHistoryList` — the container used for history cards.

### Loading history

`loadCalendarHistory(filterDate = null)` first clears the history container:

```javascript
historyList.innerHTML = "";
```

It then reads all entries from `localStorage`. No entry array exists if the key has never been set, so the code also uses `|| []`.

If the array is empty, it inserts a centered message telling the user to complete today's check-in and stops further rendering.

If a date argument is supplied, the array is filtered by exact matching of `entry.rawDate === filterDate`. Otherwise, all entries are retained:

```javascript
const filteredEntries = filterDate
    ? entries.filter(entry => entry.rawDate === filterDate)
    : entries;
```

If exact-date filtering produces no entries, a “No entries found for this specific date” message is shown.

### Rendering an entry card

For every retained entry, the script creates a `<div>`, applies inline card styles, and assigns an HTML string to `card.innerHTML`.

The displayed fields are:

- formatted date;
- current emotion, with `"Not recorded"` shown for older entries saved before
  the emotion question was added;
- screen-free status (`Yes` or `No`);
- gratitude;
- human connection;
- flow state;
- offline reset.

The selected emotion and user-entered text in gratitude, recognition, flow, and
resetNote are passed through `escapeHTML()` before they are inserted. The date
and screen-free label are generated from values saved by the application.
Escape handling protects the card markup from text containing characters such
as `<`, `>`, `&`, quotes, or apostrophes.

The escaping function replaces characters as follows:

- `&` → `&amp;`
- `<` → `&lt;`
- `>` → `&gt;`
- `'` → `&#39;`
- `"` → `&quot;`

The finished card is appended to `calendarHistoryList`.

### Date filter events

When `calendarFilter` changes, `loadCalendarHistory(e.target.value)` is called. An empty date value is effectively falsy, so the implementation loads all entries rather than filtering.

The Show All button explicitly clears the date input and calls `loadCalendarHistory()` without a filter.

Opening or switching to the calendar view also calls `loadCalendarHistory()` without a date filter, showing the complete saved history.

## 5. “Why Is This Important?” view

The importance view is static HTML. It has headings and paragraphs explaining the project's stated themes: human recognition, automation and AI, autonomy, gratitude, flow state, and screen-free activity. It contains no JavaScript logic or data storage.

## 6. Subscriptions and pricing view

`subscriptions-view` contains two informational plan cards. Its Premium price
is explicitly marked as proposed, and the notice says the benefits are
illustrative only. The view does not add menu-specific JavaScript, signup
controls, payments, reminder behavior, or a health assessment; the existing
generic `data-target` navigation displays it like the other static views.

The proposed summaries are described as reflections of user-entered check-in
trends, not medical diagnoses or advice.

## 7. Script loading

`index.html` loads `script.js` with `<script src="script.js"></script>` near the
end of the document. There is no duplicate inline application script, package
manifest, external framework, API call, or server-side code in the project.

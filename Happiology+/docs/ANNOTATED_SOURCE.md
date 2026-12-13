# Happiology+ — Annotated Source Guide

This document explains the project's actual source code for school-review purposes. It does not replace or modify the application. The runnable application consists of `index.html`; `script.js` is a separate JavaScript copy of the main inline logic. This guide distinguishes their small differences.

## Project structure

- `index.html` — layout, styling, page content, navigation, form, calendar, and the JavaScript that is actually loaded by the page.
- `script.js` — standalone JavaScript implementation corresponding to the inline logic in `index.html`. It is not linked from the HTML as a `<script src="...">` file, so the browser does not execute this copy during normal use.
- Browser `localStorage` — the only persistence mechanism. Entries remain in the browser under the key `happiologyEntries`; there is no server or database.

## 1. Document setup and interface structure

The HTML document begins with standard metadata: character encoding, responsive viewport settings, and the page title. The entire presentation is styled by CSS embedded in the `<head>`.

The CSS defines:

- four color variables for the background, card, text, and accent palette;
- global margin, padding, box sizing, and the font family;
- the header, navigation, hero, card, form, button, and footer layout;
- a centered, responsive, column-based page.

The `<body>` contains three main application views:

1. `tracker-view` — the daily check-in form.
2. `calendar-view` — saved-entry history, initially hidden.
3. `importance-view` — explanatory page content, initially hidden.

Each view is a `<main class="view-container">`. CSS initially controls the tracker and inline HTML styles hide the other two. The footer is displayed below the main content.

## 2. Navigation logic

The browser loads the application script after the DOM is ready:

```javascript
document.addEventListener("DOMContentLoaded", () => {
    // Remaining application logic
});
```

This wait ensures that elements such as `dailyForm`, `calendarFilter`, and the view containers exist before JavaScript tries to find or change them.

The script selects every element used for view navigation:

```javascript
const navTabs = document.querySelectorAll(".nav-tab, .logo");
const views = document.querySelectorAll(".view-container");
```

`.nav-tab, .logo` includes the two text navigation links and the logo. For each one, it adds a click listener that:

1. Calls `preventDefault()` to stop the link from performing normal navigation.
2. Reads the clicked element's `data-target` attribute.
3. Hides every view container by setting `display: none`.
4. Shows the view with that ID by setting `display: flex`.
5. Removes the `active` CSS class from every navigation element.
6. Restores `active` only when the clicked element is a `.nav-tab`.
7. Calls `loadCalendarHistory()` when the selected view is the calendar.

The logo can switch to the tracker but is not marked as an active tab. The actual inline script includes a defensive check that verifies `targetView` exists before changing its style. The standalone `script.js` also contains this check.

## 3. Daily check-in form

The tracker form is the element `dailyForm`. It contains:

- `gratitude` — a text area for grateful reflections;
- `recognition` — a text input for human connection;
- `flow` — a text input for a flow-state activity;
- `screenFree` — a checkbox for an offline break;
- `resetNote` — a text input for the offline activity.

The submit handler begins by preventing normal form submission:

```javascript
event.preventDefault();
```

The handler trims whitespace from the three required text values and reads the checkbox as a Boolean:

```javascript
const gratitude = document.getElementById("gratitude").value.trim();
const recognition = document.getElementById("recognition").value.trim();
const flow = document.getElementById("flow").value.trim();
const screenFree = document.getElementById("screenFree").checked;
const resetNote = document.getElementById("resetNote").value.trim();
```

### Required-field validation

If any of gratitude, recognition, or flow is empty after trimming, the handler shows an alert and returns without saving:

```javascript
if (!gratitude || !recognition || !flow) {
    alert("Please fill out the gratitude, human connection, and flow state fields before saving!");
    return;
}
```

The screen-free checkbox and reset-note text are optional. An empty reset note is converted to `"None recorded"` in the saved entry.

### Date and entry creation

The handler creates two representations of the current date:

- `rawDate` comes from `now.toISOString().split("T")[0]` and uses the ISO string's UTC date in `YYYY-MM-DD` form.
- `dateFormatted` uses `toLocaleDateString("en-US", ...)` to create text such as `"Dec 13, 2026"`.

The entry object stores exactly these values and the entered check-in fields:

```javascript
const newEntry = {
    rawDate,
    dateFormatted,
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
- screen-free status (`Yes` or `No`);
- gratitude;
- human connection;
- flow state;
- offline reset.

User-entered text in gratitude, recognition, flow, and resetNote is passed through `escapeHTML()` before it is inserted. The date and screen-free label are generated from values saved by the application. Escape handling protects the card markup from text containing characters such as `<`, `>`, `&`, quotes, or apostrophes.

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

## 6. Actual code relationship

`index.html` contains an inline copy of the JavaScript. It is wrapped in `<script>...</script>` near the end of the document and is the copy that executes.

The top-level `script.js` contains the same conceptual functions and event handlers. Its navigation block has an explicit guard:

```javascript
const targetView = document.getElementById(targetId);
if (targetView) {
    targetView.style.display = "flex";
}
```

The inline copy also includes this guard. Because it is not linked by `index.html`, editing only `script.js` does not change what a browser displays or saves. There is no build system, package manifest, external framework, API call, or server-side code in the project.

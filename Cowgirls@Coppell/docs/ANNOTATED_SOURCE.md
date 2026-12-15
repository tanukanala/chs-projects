# Coppell High School Portal — Annotated Source Guide

## 1. Project purpose

This project is a browser-only school portal. `index.html` provides the complete user interface and is the production entry page; `script.js` contains a separate implementation for announcements and a student task list, but it is not linked by `index.html`. The live page's inline JavaScript handles the hamburger menu and switches among the existing content panels.

The image `cowboys-logo.png` is referenced by the navigation bar.

## 2. Page structure and visual design

`index.html` begins with the standard HTML document setup:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Sets document encoding and mobile viewport behavior. -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Coppell High School | Cowboys Portal</title>
```

The CSS defines four page areas:

1. **Red-and-navy color variables** (`--chs-red`, `--chs-dark`, `--chs-bg`, `--chs-card`) keep the school-style palette reusable.
2. **Navigation bar** with a sticky position, school logo, and a top-right hamburger menu.
3. **Hero and content areas** with a large heading and three card grids.
4. **Footer** identifying Coppell ISD and the TSA project.

The navigation markup contains the menu toggle and links for each existing
content panel:

```html
<button id="menuToggle" aria-controls="main-menu" aria-expanded="false">☰</button>
<div class="nav-links" id="main-menu" hidden>
    <a class="nav-link" href="index.html">Home</a>
    <a class="nav-link active" href="#events" data-tab="events">Events & Calendar</a>
    <a class="nav-link" href="#student-life" data-tab="student-life">Student Life & Clubs</a>
    <a class="nav-link" href="#courses" data-tab="courses">Course Catalog</a>
</div>
```

The menu is aligned to the top-right of the navigation bar. Home returns to
`index.html`, where the default Events panel is active. The other links switch
content panels. The menu button toggles the panel, and Escape closes it and
returns focus to the button.

The three content panels use matching IDs and CSS classes:

```html
<div id="events" class="tab-content active">
    <!-- Campus events -->
</div>

<div id="student-life" class="tab-content">
    <!-- Student organizations -->
</div>

<div id="courses" class="tab-content">
    <!-- Academic courses -->
</div>
```

- `id` is used by `switchTab` to find the selected panel.
- `tab-content` is initially hidden by CSS.
- `active` is the class that makes a panel visible.
- Exactly one panel is initially visible: `events`.

The shared card layout is created with `.grid` and `.card`:

```css
.grid {
    /* Automatically creates as many 300px+ columns as fit. */
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.card {
    background: var(--chs-card);
    border: 1px solid var(--border);
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
}
```

## 3. Actual live tab-switching algorithm

The inline script listens for the menu toggle, Escape, and clicks on
`.nav-link[data-tab]`. Home follows its normal `index.html` link; each content
tab's `data-tab` identifies its panel. `switchTab(tabId, clickedLink)` shows
the selected panel, updates the active link and `aria-current`, and closes the
menu. It receives the clicked link explicitly rather than relying on the
browser's implicit global `event`.

### Logic walkthrough

1. A user opens the hamburger menu and chooses Home, Events & Calendar, Student Life & Clubs, or Course Catalog.
2. Home follows its `index.html` link and returns to the default Events view. Content-tab links invoke `switchTab` with the matching tab ID and link element.
3. `querySelectorAll('.tab-content')` gathers all panels.
4. Every panel has `active` removed, which makes it hidden because `.tab-content` has `display: none`.
5. `querySelectorAll('.nav-link')` gathers all navigation links.
6. Every link has `active` removed, clearing old red/highlight styling.
7. The matching panel and clicked link receive `active`; the link also receives `aria-current="page"`.
8. The menu closes and CSS `.tab-content.active { display: block; }` makes only the selected panel visible.
9. Escape also closes the menu and restores focus to its button.

Content-tab switching makes no network request and uses no data model, timer,
or browser storage. Home reloads the same `index.html` entry point.

## 4. Standalone `script.js` — present but not loaded

`script.js` is in the project folder, but `index.html` contains no `<script src="script.js">` tag.  It therefore does not run merely because it exists.  This guide identifies it separately so it is not confused with the live inline behavior.

### Announcements dataset

```javascript
const announcementsData = [
    {
        id: 1,
        title: "Spring Semester Final Exam Schedule Released",
        category: "academics",
        date: "May 10 - May 14",
        description: "Review the official CHS final exam timetable...",
        tag: "Academics"
    },
    // Three more announcements cover athletics, clubs/TSA, and academics.
];
```

The array is JavaScript data only.  `script.js` would filter it using `item.category`, but no announcement container or filter buttons exist in `index.html`.

### Script initialization

```javascript
document.addEventListener('DOMContentLoaded', () => {
    renderAnnouncements(announcementsData); // Requires #announcementsContainer
    loadSavedTasks();                       // Requires #taskList
    setupEventListeners();                  // Requires filter buttons and #taskForm
});
```

The code is written for a DOM shape that is not present in the current HTML.

### Intended announcement rendering

```javascript
function renderAnnouncements(items) {
    const container = document.getElementById('announcementsContainer');
    if (!container) return; // Current HTML has no matching element.

    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = `<p>No announcements found...</p>`;
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span>${item.tag}</span>
            <h3>${item.title}</h3>
            <p>📅 ${item.date}</p>
            <p>${item.description}</p>
        `;
        container.appendChild(card);
    });
}
```

The `forEach` loop creates one card for every array item and appends it to the intended container.

### Intended category filtering

```javascript
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Clear and set the active filter visually.
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');
        if (category === 'all') {
            renderAnnouncements(announcementsData);
        } else {
            const filtered =
                announcementsData.filter(item => item.category === category);
            renderAnnouncements(filtered);
        }
    });
});
```

With the intended HTML, “all” renders all four records.  Any category filter retains only records whose `category` equals the selected filter.

### Intended student checklist

The standalone script defines task functions that use the `chs_student_tasks` localStorage key:

```javascript
function saveTaskToLocalStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
}
```

- `JSON.parse(...)` converts the stored JSON string back into an array.
- `|| []` supplies an empty array when no saved task list exists.
- A new task is appended with `completed: false`.

Loading the intended list is:

```javascript
function loadSavedTasks() {
    const taskList = document.getElementById('taskList');
    if (!taskList) return;

    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = `<li>No active tasks. Add a reminder below!</li>`;
        return;
    }

    tasks.forEach((task, index) => {
        // Create a list item, add saved text, and append toggle/delete buttons.
    });
}
```

The global functions used by those generated buttons are:

```javascript
window.toggleTask = function(index) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
    loadSavedTasks();
}

window.deleteTask = function(index) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    tasks.splice(index, 1);
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
    loadSavedTasks();
}
```

Toggle reverses `completed`; delete removes the array element at `index`.  Both save the updated array and redraw the intended list.

## 5. Accuracy notes

- `index.html` does not include `script.js`.
- The live portal does not display or accept announcements and tasks from `script.js`.
- The live content is written directly into `index.html`.
- No external API, database, build system, or framework is used.
- `docs/ANNOTATED_INDEX.html` is a review copy with detailed comments on the CSS design system, navigation markup, static content panels, and inline menu/tab logic. Its Home and logo paths are adjusted to work from the `docs` folder.
- `docs/ANNOTATED_SCRIPT.js` is a review copy with comments explaining the sample data, DOM setup, category filtering, task form, localStorage operations, and list rendering. Its task and announcement features remain inactive because the production page does not load `script.js`.
- The original `index.html` and `script.js` remain the project sources; annotation comments are confined to the documentation copies.

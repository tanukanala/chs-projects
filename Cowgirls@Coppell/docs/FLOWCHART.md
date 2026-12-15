# Coppell High School Portal — Main Workflow Flowchart

JPG export: [view or download the flowchart](./FLOWCHART.jpg).

```mermaid
flowchart TD
    A[Open portal] --> B[Show Events by default]
    B --> C{User action}
    C -->|Open menu or press Escape| D[Toggle menu or close it and restore focus]
    D --> C
    C -->|Home| B
    C -->|Choose content tab| E[Select Events, Student Life, or Courses]
    E --> F[Show selected content and close menu]
    F --> C
```

## Algorithm description

The actual executable workflow is the inline menu and tab-switching logic near the bottom of `index.html`.

1. The portal opens on the Events panel.
2. The menu opens and closes with its button; Escape closes it and restores focus.
3. Home returns to Events. Choosing a content tab displays Events, Student Life, or Courses and closes the menu.

## Important separation: `script.js`

The project also contains `script.js`, with intended workflows for:

- filtering announcement records,
- adding a student task,
- saving tasks in `localStorage`,
- toggling task completion, and
- deleting tasks.

However, `index.html` does not link to `script.js` and none of its required elements (`#announcementsContainer`, `.filter-btn`, `#taskForm`, or `#taskList`) are present. Therefore, those functions are not part of the current browser workflow and are intentionally excluded from the flowchart of the actual application behavior.

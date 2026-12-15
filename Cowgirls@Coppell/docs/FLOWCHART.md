# Coppell High School Portal — Main Workflow Flowchart

JPG export: [view or download the flowchart](./FLOWCHART.jpg).

```mermaid
flowchart TD
    A[User opens index.html] --> B[Browser loads HTML and embedded CSS]
    B --> C[Navigation is displayed with Events active and menu closed]
    C --> D[Hero and Events panel are visible]
    D --> E{User action}

    E -->|Press menu button| F[Open menu and update ARIA state]
    F --> E

    E -->|Press Escape while menu is open| G[Close menu and return focus to menu button]
    G --> E

    E -->|Select Home| H0[Open index.html with Events as the default panel]
    H0 --> D

    E -->|Select a content tab| H[Read selected tab ID]
    H --> I[Remove active state from all panels and links]
    I --> J[Show selected panel and mark its menu link active]
    J --> K[Close menu and update ARIA state]
    K --> L{Which tab was selected?}

    L -->|events| M1[Display Upcoming Campus Events]
    L -->|student-life| M2[Display Student Life and Organizations]
    L -->|courses| M3[Display Academic Course Catalog]

    M1 --> N[Update browser display]
    M2 --> N
    M3 --> N
    N --> O{User chooses another action?}
    O -->|Open menu| F
    O -->|Select Home| H0
    O -->|Select content tab| H
    O -->|No| P[Display remains on selected tab]
```

## Algorithm description

The actual executable workflow is the inline menu and tab-switching logic near the bottom of `index.html`.

1. The browser loads the page and CSS.
2. The Events panel and Events link start active.
3. The top-right menu button toggles the navigation panel and its ARIA state.
4. Selecting Home reloads `index.html`, where the Events panel is selected by default.
5. Selecting Events, Student Life, or Course Catalog shows its corresponding panel, updates the active link, and closes the menu.
6. Pressing Escape closes an open menu and returns focus to the menu button.
7. CSS `.tab-content.active { display: block; }` makes only the selected panel visible.
8. The page remains on the selected tab until another link is chosen.

## Important separation: `script.js`

The project also contains `script.js`, with intended workflows for:

- filtering announcement records,
- adding a student task,
- saving tasks in `localStorage`,
- toggling task completion, and
- deleting tasks.

However, `index.html` does not link to `script.js` and none of its required elements (`#announcementsContainer`, `.filter-btn`, `#taskForm`, or `#taskList`) are present. Therefore, those functions are not part of the current browser workflow and are intentionally excluded from the flowchart of the actual application behavior.

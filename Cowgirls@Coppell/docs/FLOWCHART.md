# Coppell High School Portal — Main Workflow Flowchart

```mermaid
flowchart TD
    A[User opens index.html] --> B[Browser loads HTML and embedded CSS]
    B --> C[Navigation is displayed with Events active]
    C --> D[Hero and Events panel are visible]
    D --> E{User selects navigation link?}

    E -->|No| F[Portal remains on Events panel]
    E -->|Yes| G[onclick calls switchTab with tab ID]

    G --> H[Collect all elements having class tab-content]
    H --> I[Remove active class from every tab-content]
    I --> J[Collect all elements having class nav-link]
    J --> K[Remove active class from every nav-link]
    K --> L[Find document element with the supplied tab ID]
    L --> M[Add active class to selected panel]
    M --> N[Add active class to the clicked navigation link]
    N --> O{Which tab was selected?}

    O -->|events| P1[Display Upcoming Campus Events]
    O -->|student-life| P2[Display Student Life and Organizations]
    O -->|courses| P3[Display Academic Course Catalog]

    P1 --> Q[Update browser display]
    P2 --> Q
    P3 --> Q
    Q --> R{User chooses another link?}
    R -->|Yes| G
    R -->|No| S[Display remains on selected tab]
```

## Algorithm description

The actual executable workflow is the inline `switchTab(tabId)` function near the bottom of `index.html`.

1. The browser loads the page and CSS.
2. The Events panel and Events link start with the `active` class.
3. A navigation link calls `switchTab` and passes `events`, `student-life`, or `courses`.
4. The function removes `active` from all panels.
5. The function removes `active` from all navigation links.
6. The matching panel ID receives `active`, making it visible through `.tab-content.active`.
7. The clicked link receives `active`, changing its visual state.
8. The page remains on the selected tab until another link is chosen.

## Important separation: `script.js`

The project also contains `script.js`, with intended workflows for:

- filtering announcement records,
- adding a student task,
- saving tasks in `localStorage`,
- toggling task completion, and
- deleting tasks.

However, `index.html` does not link to `script.js` and none of its required elements (`#announcementsContainer`, `.filter-btn`, `#taskForm`, or `#taskList`) are present.  Therefore, those functions are not part of the current browser workflow and are intentionally excluded from the flowchart of the actual application behavior.

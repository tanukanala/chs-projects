# HAPPIOLOGY — Main Workflow Flowchart

JPG exports: [main workflow](./FLOWCHART.jpg) and [practice-card sub-flow](./PRACTICE_CARD_SUBFLOW.jpg).

```mermaid
flowchart TD
    A[Browser loads index.html] --> B[Load embedded CSS and HTML structure]
    B --> C[Load script.js]
    C --> D[Cache dashboard, side panels, factor buttons, and SVG lines]
    D --> E[Render everyday-practice cards in left and right panels]
    E --> F{User action}

    F -->|Open or close site menu| F1[Toggle Home, About, More and ARIA state]
    F1 --> F
    F -->|Escape with menu open| F2[Close menu and return focus to menu button]
    F2 --> F
    F -->|Select About| F3[Show About in accessible dialog]
    F3 --> F
    F -->|Select More| F4[Navigate to Happiology+ site]
    F -->|Select Home| F5[Return to dashboard]
    F3 -->|Escape with dialog open| F6[Close dialog and restore focus]
    F6 --> F
    F -->|Activate a factor| G1{Input method}

    G1 -->|Non-touch pointer| G[Pointer enters factor button]
    G1 -->|Keyboard| H[Visible keyboard focus reaches factor button]
    G1 -->|Touch or hover-none| I[User taps or clicks factor button]

    G --> J[showFactor key]
    H --> J
    I --> K[toggleFactor key]
    K --> L{Is this the open factor?}
    L -->|Yes| M[closePanel]
    L -->|No| J

    J --> N{Is openFactor already the requested factor?}
    N -->|Yes| O[Keep panel open]
    N -->|No| P[closePanel: restore practice panels and clear active states]
    P --> Q[selectFactor key: highlight matching button and SVG line]
    Q --> R[Read factors key]
    R --> S[Map sections and resources into HTML]
    S --> T[Choose left or right panel from details.side]
    T --> T1[Render cited evidence chart from details.visual]
    T1 --> U[Render factor title, project weight, sections, caution, source, and links]
    U --> V[Set openFactor and aria-expanded]
    V --> W[Factor detail is visible]

    M --> X[Render both practice panels]
    X --> Y[Clear button and line active states]
    Y --> Z[Set openFactor to null]
    Z --> AA[Practice panels are visible]

    W --> AB{Dismissal or practice action}
    AB -->|Close button| M
    AB -->|Escape key| M
    AB -->|Non-touch pointer leaves dashboard| AC{Is focus visibly inside dashboard?}
    AC -->|No| M
    AC -->|Yes| W
    AB -->|Keyboard focus leaves dashboard| AD{Is pointer in dashboard?}
    AD -->|No| M
    AD -->|Yes| W
    AB -->|Activate a practice card| AE[Toggle stored practice ID for that side]
    AE --> AF[Save panel scroll position]
    AF --> AG[Rerender that practice panel]
    AG --> AH[Restore keyboard focus to the reconstructed card button]
    AH --> AI[Factor detail and opposite practice panel remain as applicable]
```

## Practice-card sub-flow

```mermaid
flowchart TD
    A[User activates a practice card button] --> B[Read practice ID from aria-controls]
    B --> C{Is that ID already stored for this side?}
    C -->|Yes| D[Set expandedPractices side to null]
    C -->|No| E[Store practice ID for that side]
    D --> F[Save current panel scroll position]
    E --> F
    F --> G[Rerender all cards on the selected side]
    G --> H[Open card: hide is removed and aria-expanded is true]
    G --> I[Closed cards: detail remains hidden]
    H --> J[Restore panel scroll position]
    I --> J
    J --> K[Refocus reconstructed button for keyboard users]
```

## State summary

- `openFactor = null`: the left and right practice panels are displayed.
- `openFactor = economic|psychological|social|biological|ai`: matching factor
  detail replaces one side panel.
- Each factor detail includes a source-linked visual data chart. External
  measures are presented separately from the project-assigned factor weights.
- `expandedPractices.left/right = practice id|null`: controls disclosure within
  the practice cards for each side.
- Each selected factor updates all matching button and connector states:
  exactly one factor button and one SVG line may be active.

## Code paths described

The chart is based on `index.html` and `script.js`, specifically:

- Initial setup: `renderPracticePanels()` and script startup.
- Practice rendering: `renderPracticePanel(side, preserveScroll)`.
- Practice disclosure: the `.practice-toggle` click handler.
- Factor display: `showFactor`, `renderFactor`, and `selectFactor`.
- Factor routing: `details.side` and `panels.left/right`.
- Closing: `closePanel`.
- Pointer, keyboard, touch, Escape, and focus/hover cleanup listeners.

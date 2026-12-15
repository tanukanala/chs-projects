# HAPPIOLOGY — Main Workflow Flowchart

JPG exports: [main workflow](./FLOWCHART.jpg) and [practice-card sub-flow](./PRACTICE_CARD_SUBFLOW.jpg).

```mermaid
flowchart TD
    A[Load dashboard and practice cards] --> B{User action}
    B -->|Select factor| C[Show factor detail with cited chart and resources]
    C --> D{Next action}
    D -->|Close, Escape, or leave| A
    D -->|Expand practice card| E[Toggle card and restore scroll and focus]
    E --> B
    B -->|Open menu| F{Choose menu item}
    F -->|Home| A
    F -->|About| G[Show accessible About dialog]
    G --> B
    F -->|More| H[Navigate to Happiology+]
```

## Practice-card sub-flow

```mermaid
flowchart TD
    A[Activate a practice card] --> B{Card already open?}
    B -->|Yes| C[Collapse card]
    B -->|No| D[Expand selected card]
    C --> E[Preserve panel scroll and restore button focus]
    D --> E
    E --> F[Keep other panel and factor state intact]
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

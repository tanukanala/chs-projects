# Happiology+ — Main Workflow Flow Chart

The flow chart below represents the behavior of `index.html`, including navigation, the static subscription display, form saving, local browser storage, calendar filtering, and history rendering.

JPG export: [view or download the flowchart](./FLOWCHART.jpg).

```mermaid
flowchart TD
    A[Open Happiology+] --> B[Initialize navigation, check-in, and calendar]
    B --> C{User action}
    C -->|Navigate| D[Switch Home, About, SignIn, More / Calendar, or Subscriptions]
    D -->|More / Calendar| E[Load saved entries and optional date filter]
    E --> F[Show matching history or an empty state]
    F --> C
    D -->|SignIn| G[Show backend work-in-progress message]
    G --> C
    D -->|Subscriptions| L[Display Standard and Premium plan concepts]
    L --> C
    D -->|Home or About| C
    C -->|Submit check-in| H{Emotion and required reflections valid?}
    H -->|No| I[Show validation; do not save]
    I --> C
    H -->|Yes| J[Save dated entry with emotion to localStorage]
    J --> K[Show success and reset form]
    K --> C
```

## Workflow description

1. Navigation switches between the site views; SignIn displays its backend work-in-progress message, and Subscriptions shows nonfunctional plan concepts.
2. A check-in requires an emotion and the required reflections before it is saved with its date in `localStorage`.
3. Calendar history loads saved entries and can show all dates or filter by a selected date.
4. History content is escaped before display; data stays in this browser and is not server-synced.

## Data path summary

```text
Form controls, including current-emotion choice
    -> submit event handler
    -> validation
    -> entry object
    -> JSON array in localStorage["happiologyEntries"]
    -> exact-date filter or Show All
    -> escaped history card HTML
    -> calendarHistoryList
```

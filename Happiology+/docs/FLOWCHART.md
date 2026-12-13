# Happiology+ — Main Workflow Flow Chart

The flow chart below represents the actual behavior of `index.html`, including navigation, form saving, local browser storage, calendar filtering, and history rendering.

```mermaid
flowchart TD
    A[Page opens] --> B[DOMContentLoaded event fires]
    B --> C[Find navigation elements and application views]
    C --> D[Register view-switch, form-submit, and history-filter event handlers]
    D --> E{User action}

    E -->|Select navigation link or logo| F[Read data-target view ID]
    F --> G[Hide all view containers]
    G --> H[Show selected view]
    H --> I[Remove active styling from navigation links]
    I --> J{Selected view is Calendar?}
    J -->|Yes| K[Load all saved history]
    J -->|No| L[Do not change saved history]
    K --> L
    L --> E

    E -->|Submit daily check-in| M[Prevent normal form submission]
    M --> N[Trim gratitude, recognition, and flow text]
    N --> O[Read screen-free checkbox]
    O --> P[Trim offline reset note]
    P --> Q{Gratitude, recognition, and flow all filled?}
    Q -->|No| R[Show required-fields alert]
    R --> S[Do not save entry]
    S --> E

    Q -->|Yes| T[Get current date and time]
    T --> U[Create UTC YYYY-MM-DD rawDate]
    U --> V[Create English formatted display date]
    V --> W[Create entry object]
    W --> X[Use None recorded if reset note is blank]
    X --> Y[Read happiologyEntries from localStorage]
    Y --> Z{Saved JSON found?}
    Z -->|Yes| AA[Parse JSON into entry array]
    Z -->|No| AB[Use empty entry array]
    AA --> AC[Insert new entry at start]
    AB --> AC
    AC --> AD[Write updated array as JSON to localStorage]
    AD --> AE[Show success alert]
    AE --> AF[Reset form fields]
    AF --> E

    E -->|Open or revisit Calendar view| K

    E -->|Choose a date| AG[Read selected date value]
    AG --> AH[Clear history list]
    AH --> AI[Read and parse happiologyEntries]
    AI --> AJ{Any saved entries?}
    AJ -->|No| AK[Show no-check-ins message]
    AJ -->|Yes| AL[Filter entries by exact rawDate match]
    AL --> AM{Matching entries found?}
    AM -->|No| AN[Show no entries for date message]
    AM -->|Yes| AO[For each matching entry]
    AO --> AP[Escape gratitude, recognition, flow, and reset text]
    AP --> AQ[Create and style a history card]
    AQ --> AR[Append card to history list]
    AR --> AO
    AK --> E
    AN --> E
    AR --> E

    E -->|Press Show All| AS[Clear date input]
    AS --> K

    E -->|No further action| AT[Remain on current view]
    AT --> E
```

## Workflow description

1. The page initializes after `DOMContentLoaded` and registers navigation, form, date-filter, and show-all events.
2. Navigation hides all `<main>` views and displays the selected view. Switching to the calendar immediately reloads history.
3. A submitted check-in is rejected if gratitude, human connection, or flow state is blank after whitespace trimming.
4. Valid check-ins are stored as objects in a browser-local JSON array named `happiologyEntries`. New entries are placed at the front.
5. The calendar reads the full list, optionally filters it by exact `rawDate`, and creates one escaped HTML card per matching entry.
6. Show All removes the date filter. There is no server synchronization or cross-browser persistence.

## Data path summary

```text
Form controls
    -> submit event handler
    -> validation
    -> entry object
    -> JSON array in localStorage["happiologyEntries"]
    -> exact-date filter or Show All
    -> escaped history card HTML
    -> calendarHistoryList
```

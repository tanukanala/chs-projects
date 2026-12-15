# Happiology+ — Main Workflow Flow Chart

The flow chart below represents the actual behavior of `index.html`, including navigation, form saving, local browser storage, calendar filtering, and history rendering.

JPG export: [view or download the flowchart](./FLOWCHART.jpg).

```mermaid
flowchart TD
    A[Page opens] --> B[DOMContentLoaded event fires]
    B --> C[Find navigation elements and application views]
    C --> D[Register menu, view-switch, form-submit, and history-filter handlers]
    D --> E{User action}

    E -->|Press sandwich-menu button| M0[Toggle menu visibility and ARIA state]
    M0 --> E

    E -->|Press Escape while menu is open| M1[Close menu and return focus to menu button]
    M1 --> E

    E -->|Select menu link or logo| F[Read data-target view ID]
    F --> G[Hide all view containers]
    G --> H[Show selected view and close menu]
    H --> I[Update active menu item]
    I --> J{Selected view}
    J -->|More / calendar| K[Load all saved history]
    J -->|SignIn| M2[Show backend connection work-in-progress message]
    J -->|Home or About| L[Do not change saved history]
    K --> L
    L --> E

    E -->|Submit daily check-in| FORM0[Browser checks required emotion radio]
    FORM0 --> FORM1{Emotion selected?}
    FORM1 -->|No| FORM2[Show native required-choice prompt]
    FORM2 --> E
    FORM1 -->|Yes| M[Prevent normal form submission]
    M --> N[Read selected current emotion]
    N --> O[Trim gratitude, recognition, and flow text]
    O --> P[Read screen-free checkbox]
    P --> Q[Trim offline reset note]
    Q --> R{Emotion, gratitude, recognition, and flow valid?}
    R -->|No| S[Show required-fields alert]
    S --> S1[Do not save entry]
    S1 --> E

    R -->|Yes| T[Get current date and time]
    T --> U[Create UTC YYYY-MM-DD rawDate]
    U --> V[Create English formatted display date]
    V --> W[Create entry object including emotion]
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
    AO --> AP[Escape emotion, gratitude, recognition, flow, and reset text]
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
3. The browser requires one of the four current-emotion radio options before dispatching a valid form submission.
4. The submit handler rejects the entry if emotion, gratitude, human connection, or flow state is missing; gratitude, human connection, and flow are checked after whitespace trimming.
5. Valid check-ins, including the selected emotion, are stored as objects in a browser-local JSON array named `happiologyEntries`. New entries are placed at the front.
6. The calendar reads the full list, optionally filters it by exact `rawDate`, and creates one escaped HTML card per matching entry, including the emotion or “Not recorded” for older entries.
7. Show All removes the date filter. There is no server synchronization or cross-browser persistence.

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

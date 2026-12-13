# Happiology+

## Contents

- [Project overview](#project-overview)
- [Technology stack](#technology-stack)
- [Functionality](#functionality)
- [Project documents](#project-documents)
  - [Annotated source guide](./docs/ANNOTATED_SOURCE.md)
  - [Flowchart](./docs/FLOWCHART.md)

## Project overview

Happiology+ is a browser-based daily well-being check-in and reflection
application. It lets users record personal reflections and revisit saved
entries in a calendar-style history.

## Technology stack

- **HTML5** provides the application views, navigation, check-in form, and
  history content.
- **CSS3** is embedded in the page and styles the responsive layout, cards,
  navigation, form controls, and buttons.
- **Vanilla JavaScript** handles navigation, form validation, entry creation,
  history filtering, rendering, and text escaping.
- **Browser `localStorage`** stores check-in entries on the user's device under
  the `happiologyEntries` key.

There is no server, database, framework, external API, or build system. The
page's inline JavaScript is the executable application logic; the separate
top-level `script.js` is not loaded by `index.html`.

## Functionality

The application has three views:

1. **Daily check-in:** users enter gratitude, human connection, and a flow-state
   activity. They may also record a screen-free break and an offline reset
   activity. The three text fields are required; valid entries are saved in
   the browser and the form is cleared.
2. **Calendar/history:** users can review saved check-ins, filter entries by
   date, or show all entries. User-entered text is escaped before it is added
   to the history page.
3. **Importance:** static project information describes the themes behind the
   check-in.

Saved entries remain in the same browser's local storage; they are not sent to
a remote service.

## Project documents

- [Annotated source guide](./docs/ANNOTATED_SOURCE.md) describes the page layout,
  data handling, navigation, validation, storage, and history logic.
- [Flowchart](./docs/FLOWCHART.md) diagrams the check-in and history workflows.

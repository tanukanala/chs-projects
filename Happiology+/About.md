# Happiology+

## Contents

- [Project overview](#project-overview)
- [Technology stack](#technology-stack)
- [Functionality](#functionality)
- [Development approach](#development-approach)
  - [Bugs and issues addressed](#bugs-and-issues-addressed)
- [Project documents](#project-documents)
  - [Annotated source guide](./docs/ANNOTATED_SOURCE.md)
  - [Flowchart](./docs/FLOWCHART.md)

## Project overview

Happiology+ is a browser-based daily well-being check-in and reflection
application. It lets users record personal reflections and revisit saved
entries in a calendar-style history.

## Technology stack

- **HTML5** provides the application views, sandwich-menu navigation,
  check-in form, and history content.
- **CSS3** is embedded in the page and styles the responsive layout, cards,
  menu, form controls, and buttons.
- **Vanilla JavaScript** in `script.js` handles menu navigation, form
  validation, entry creation, history filtering, rendering, and text escaping.
- **Browser `localStorage`** stores check-in entries on the user's device under
  the `happiologyEntries` key.

There is no server, database, framework, external API, or build system.
`index.html` loads the executable application logic from `script.js`.

## Functionality

The sandwich menu is in the top-left of the header. Its items open:

1. **Home:** the daily check-in, where users choose their current emotion from
   four emoji options, enter gratitude, human connection, and a flow-state
   activity, and may record a screen-free break and offline reset. The emotion
   and three text fields are required; valid entries are saved in the browser
   and the form is cleared.
2. **SignIn:** a placeholder view displays “Connection to backend work in
   progress, try after some time”; no backend connection is attempted.
3. **About:** static project information describes the themes behind the
   check-in.
4. **More:** calendar/history, where users can review saved check-ins, filter
   entries by date, or show all entries. User-entered text is escaped before
   it is added to the history page.

Saved entries remain in the same browser's local storage; they are not sent to
a remote service.

## Development approach

The idea began as a companion experience for turning well-being themes into a short daily reflection. Brainstorming shaped four emotion choices alongside gratitude, human connection, flow, optional screen-free time, and an offline reset note. The page was developed with static HTML, CSS, and vanilla JavaScript, using browser localStorage for check-ins and a calendar view to revisit them. SignIn remains a clear backend-in-progress notice rather than implying that authentication is available. Validation, storage, and history rendering were refined so users can submit complete entries and safely review them on the same device.

### Bugs and issues addressed

- Added the current-emotion choice to validation and saved entries so it is retained in each check-in.
- Prevented incomplete submissions when required emotion or reflection fields are missing or blank.
- Updated calendar cards to display saved emotions and to show “Not recorded” for older entries without that field.
- Kept the SignIn menu item honest with the requested backend work-in-progress message instead of a nonfunctional sign-in flow.

## Project documents

- [Annotated source guide](./docs/ANNOTATED_SOURCE.md) describes the page layout,
  data handling, navigation, validation, storage, and history logic.
- [Flowchart](./docs/FLOWCHART.md) diagrams the check-in and history workflows.

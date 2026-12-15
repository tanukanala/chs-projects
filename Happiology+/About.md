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
  check-in form, history content, and static subscription-plan display.
- **CSS3** is embedded in the page and styles the responsive layout, cards,
  menu, form controls, buttons, and plan cards.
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
5. **Subscriptions:** a display-only comparison of Standard and Premium
   concepts. Standard is shown as free; the proposed Premium price is
   $4.99/month and its reminders and intelligent, non-diagnostic summaries of
   self-reported well-being trends are planned perks only. No subscription,
   payment, reminder, or summary feature is active.

Saved entries remain in the same browser's local storage; they are not sent to
a remote service.

## Development approach

Happiology+ applies the broader well-being topic to a personal daily check-in and reflection. The prompts evolved to cover gratitude, human connection, flow, optional screen-free time, and an offline reset; a later iteration added a required current-emotion choice with four emoji options. The page uses HTML, CSS, and vanilla JavaScript, with valid dated entries stored in browser `localStorage` rather than sent to a server. Its More view presents calendar history with date filtering, escaped entry content, and a “Not recorded” fallback for older entries without an emotion. The left menu now also includes a display-only subscription comparison, with proposed pricing and planned perks clearly marked as inactive. Documentation explains the SignIn placeholder, emotion validation and storage, history flow, and non-diagnostic boundaries of the proposed summary feature.

### Bugs and issues addressed

- Added the current-emotion choice to validation and saved entries so it is retained in each check-in.
- Prevented incomplete submissions when required emotion or reflection fields are missing or blank.
- Updated calendar cards to display saved emotions and to show “Not recorded” for older entries without that field.
- Kept the SignIn menu item honest with the requested backend work-in-progress message instead of a nonfunctional sign-in flow.
- Added a nonfunctional Standard/Premium plan display and labeled its proposed price and planned perks so they cannot be mistaken for active subscription features.

## Project documents

- [Annotated source guide](./docs/ANNOTATED_SOURCE.md) describes the page layout,
  data handling, navigation, validation, storage, and history logic.
- [Flowchart](./docs/FLOWCHART.md) diagrams the check-in and history workflows.

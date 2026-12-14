# Coppell High School Portal

## Contents

- [Project overview](#project-overview)
- [Technology stack](#technology-stack)
- [Functionality](#functionality)
- [Project documents](#project-documents)
  - [Annotated source guide](./docs/ANNOTATED_SOURCE.md)
  - [Flowchart](./docs/FLOWCHART.md)
  - [Annotated HTML source](./docs/ANNOTATED_INDEX.html)
  - [Annotated JavaScript source](./docs/ANNOTATED_SCRIPT.js)

## Project overview

A browser-based Coppell High School portal presenting school events, student
life and clubs, and a course catalog in a single page.

## Technology stack

- **HTML5** defines the page structure and content.
- **CSS3** provides the school-themed colors, responsive card grids, and tab
  visibility, dropdown menu, and active-state styling.
- **Vanilla JavaScript** powers the hamburger menu and navigation tab switcher.
- **Static browser assets** include the referenced school logo image.

The project has no framework, build system, server, database, external API, or
browser storage. The standalone `script.js` contains additional announcement
and task-list logic, but the live `index.html` does not load it.

## Functionality

The top-right hamburger menu includes **Home**, **Events & Calendar**,
**Student Life & Clubs**, and **Course Catalog**. Home returns to `index.html`
with the default Events panel selected. Selecting one of the three content
links hides the other panels, reveals the matching panel, updates the
active-link styling, and closes the menu. The current live workflow is limited
to switching among this prewritten content; it does not fetch or save data.

## Project documents

- [Annotated source guide](./docs/ANNOTATED_SOURCE.md) explains the page structure,
  styling, live tab behavior, and the inactive standalone script.
- [Flowchart](./docs/FLOWCHART.md) diagrams the active tab-selection workflow.
- [Annotated HTML source](./docs/ANNOTATED_INDEX.html) is an annotated copy of the
  page source.
- [Annotated JavaScript source](./docs/ANNOTATED_SCRIPT.js) is an annotated copy of
  the standalone script.

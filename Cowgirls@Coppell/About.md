# Coppell High School Portal

## Contents

- [Project overview](#project-overview)
- [Technology stack](#technology-stack)
- [Functionality](#functionality)
- [Development approach](#development-approach)
  - [Bugs and issues addressed](#bugs-and-issues-addressed)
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

## Development approach

Cowgirls@Coppell was organized as a single-page school portal for campus events, student organizations, and course information. Brainstorming kept the experience focused on those three existing content areas, with Events as the default view and a top-right menu for moving between them. The portal was implemented as static HTML and CSS with inline JavaScript that switches panels, updates the active link, and manages the menu's accessibility state. Home was added as a shortcut back to the default Events view, while Escape handling closes the menu and restores focus to its button. Source review showed that the separate `script.js` announcement and task features are not connected to the live page, so the project documentation and annotated copies distinguish them from the working portal.

### Bugs and issues addressed

- Added and wired Home so it returns to the default Events panel.
- Corrected tab switching so the selected panel and menu link update together and the menu closes after selection.
- Synchronized menu visibility with its ARIA label and expanded state; Escape closes the menu and restores focus to its button.
- Fixed the annotated HTML copy’s logo path so the image resolves from the `docs` folder.

### Known limitation

The separate `script.js` contains announcement-filter and study-task code, but the live `index.html` does not load it and does not provide its required elements. Those features are documented as inactive rather than listed as fixed or available.

## Project documents

- [Annotated source guide](./docs/ANNOTATED_SOURCE.md) explains the page structure,
  styling, live tab behavior, and the inactive standalone script.
- [Flowchart](./docs/FLOWCHART.md) diagrams the active tab-selection workflow.
- [Annotated HTML source](./docs/ANNOTATED_INDEX.html) is an annotated copy of the
  page source.
- [Annotated JavaScript source](./docs/ANNOTATED_SCRIPT.js) is an annotated copy of
  the standalone script.

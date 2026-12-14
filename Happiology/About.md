# HAPPIOLOGY

## Contents

- [Project overview](#project-overview)
- [Technology stack](#technology-stack)
- [Functionality](#functionality)
- [Project documents](#project-documents)
  - [Annotated source code](./docs/ANNOTATED_SOURCE_CODE.md)
  - [Flowcharts](./docs/FLOWCHART.md)
  - [Submission index](./docs/README.md)

## Project overview

HAPPIOLOGY is an interactive, browser-based educational dashboard about
factors associated with happiness and everyday well-being practices.

## Technology stack

- **HTML5** structures the dashboard, factor controls, detail panels, and
  practice cards, and a site menu linking to project documentation.
- **CSS3** supplies the responsive layout, visual design, factor placements,
  equal-gap connector lines, documentation menu, and reduced-motion behavior.
- **Vanilla JavaScript** models factor and practice content, renders panels,
  and manages factor, practice, and accessible menu interactions.
- **Inline SVG** draws the connectors between the central graphic and factor
  controls.
- **Browser DOM and accessibility APIs** support mouse, keyboard, and touch
  interactions and update ARIA states.

The project runs in the browser without a framework, build system, server,
database, or local data persistence.

## Functionality

The dashboard initially displays everyday well-being practice panels on both
sides of a central graphic. Users can expand a practice to read its explanation
and research link. Activating one of five factor controls—economic,
psychological, social, biological, or AI impact—highlights its connector and
shows its explanatory research content in the corresponding side panel.
The top-left menu has the same four options as Happiology+: Home, SignIn,
About, and More. SignIn displays the backend-work-in-progress message; About
opens this project overview, and More opens the documentation index. All five
network bubbles are placed at a common radius so their connector gaps match.
Closing the panel, pressing Escape, or leaving the dashboard returns to the
practice view. The layout adapts to smaller screens and respects the
reduced-motion preference. Each factor detail also includes a colorful,
cited chart with factual data from Our World in Data, WHO, CDC, or ILO. The
charts provide context; they do not calculate the project's factor weights or
prove causation.

## Project documents

- [Annotated source code](./docs/ANNOTATED_SOURCE_CODE.md) explains the page,
  content model, rendering, state, accessibility, and interactions.
- [Flowcharts](./docs/FLOWCHART.md) diagram the factor-selection and practice-card
  workflows.
- [Submission index](./docs/README.md) provides the existing school-submission
  document index.

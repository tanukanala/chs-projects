# School Submission Documentation

This directory contains documentation for the existing HAPPIOLOGY project.
It does not alter the production application.

## Deliverables

1. [ANNOTATED_SOURCE_CODE.md](ANNOTATED_SOURCE_CODE.md) — reviewer-facing
   explanation of `index.html` and `script.js`, including an annotated reading
   of the JavaScript data, rendering, and interaction paths.
2. [FLOWCHART.md](FLOWCHART.md) — Mermaid flowcharts and JPG exports for the
   main factor workflow and everyday-practice disclosure workflow.

## Code paths described

| Deliverable | Production code paths |
|---|---|
| Annotated source | HTML header/three-option site menu and About/community-activity dialog views/dashboard/panels/universe structure; embedded CSS; equal-radius connector layout; `factors` and sourced chart data; `practices`; DOM caches; menu, practice, and chart rendering; factor state and rendering; pointer, keyboard, touch, focus, and Escape handlers |
| Flowchart | Page initialization; Home/About/More menu routes and Escape behavior; Dallas-area community activity directory links; equal-gap factor network; factor activation by hover/focus/touch; same-factor guard; sourced chart rendering; practice restoration; left/right panel routing; active button/line state; close behavior; practice-card expansion |

## Project structure documented

- `index.html`: semantic structure, embedded CSS, SVG network, factor controls,
  side panels, and script reference.
- `script.js`: factor/practice content, rendering, event handling, and state.
- `Readme.md`: existing project overview and developer notes.

The documentation describes the current sources and application behavior.
Charts use cited external measures and are not used to calculate the project
weights.

# HAPPIOLOGY

HAPPIOLOGY is a responsive, browser-based educational dashboard for exploring the Human Happiness Index. It presents five factors that may influence well-being, explains their relationship to happiness research, and provides everyday practices visitors can explore.

The project is designed as a static website. It does not require a server-side framework, database, API key, or package installation.

## Features

- Displays five happiness factors in a radial, interactive network:
  - Economic
  - Psychological
  - Social
  - Biological
  - AI Impact
- Provides a top-left menu with Home, About, and More. About opens an in-page
  project overview; More opens Dallas-area activity ideas and links to current
  event, recreation, library, and volunteer directories.
- Opens factor-specific research panels on the left or right of the dashboard.
- Highlights the matching SVG connector line for the selected factor.
- Uses a common radial distance for all factor bubbles so the connector gaps
  have equal length.
- Displays project-assigned factor weights and research cautions.
- Adds a colorful, source-linked evidence chart to each factor panel, with
  separately labeled measures from Our World in Data, WHO, CDC, and ILO.
- Provides links to external research resources.
- Shows expandable everyday well-being practice cards.
- Supports mouse hover, keyboard focus, touch activation, and Escape-to-close behavior.
- Offers community activity ideas with links to live local directories; event
  schedules and availability are maintained by the organizers.
- Uses accessible ARIA state attributes and live regions for dynamic content.
- Adapts the layout for desktop, tablet, and mobile viewports.
- Honors the user's reduced-motion preference.

### Community activity resources

The More menu offers activity ideas and links to schedules maintained by local
organizations:

- [Dallas Parks events calendar](https://www.dallasparks.org/calendar.aspx?CID=14)
- [Dallas Public Library events](https://www.dallaslibrary.org/events)
- [Dallas recreation centers](https://www.dallasparks.org/160/Recreation-Centers)
- [Dallas-area volunteer opportunities](https://www.idealist.org/en/volunteer-in-dallas)

Confirm dates, registration, cost, and accessibility details with each
organizer; Happiology does not maintain or verify live listings.

## Technical Stack

### HTML

`index.html` provides the semantic document structure and includes the application's styles in an embedded `<style>` block.

Main elements include:

- A page header
- The three-column dashboard
- Two dynamically populated `<aside>` panels
- An SVG network for factor connector lines
- A central visual anchor
- Five accessible factor buttons
- A script reference to `script.js`

### CSS

The application uses plain CSS, including:

- CSS custom properties for colors and reusable visual tokens
- CSS Grid for the desktop and mobile dashboard layouts
- `clamp()` and container query units for responsive sizing
- `dvh` and `100vh` viewport height fallbacks
- Absolute positioning for the radial factor buttons
- Glass-like translucency and `backdrop-filter`
- Hover, focus-visible, and active states
- Reduced-motion handling with `prefers-reduced-motion`

The document has responsive breakpoints at approximately 1100px and 850px.

### JavaScript

`script.js` provides all dynamic behavior. It uses:

- Plain browser JavaScript with no external libraries or framework dependencies
- Data objects for factors and everyday practices
- DOM element caching
- Array mapping and joined HTML templates
- Pointer, focus, click, focusout, pointerleave, and keyboard events
- Media queries for touch and hover detection
- ARIA state updates
- Scroll-position preservation for expandable practice cards

### SVG

The SVG in `index.html` draws the five dashed connector lines from the central Human Brain anchor to the factor circles. JavaScript toggles each line's `is-active` class to match the currently selected factor.

## Project Structure

```text
Happiology/
|-- index.html  # Page structure, embedded CSS, SVG network, and factor controls
|-- script.js   # Content data, rendering functions, and interaction behavior
`-- Readme.md   # Project overview and developer documentation
```

## Application Functionality

### Initial State

When the page loads:

1. JavaScript caches the dashboard, side panels, factor buttons, and SVG lines.
2. `renderPracticePanels()` renders everyday practices in both side panels.
3. The practice panels are visible by default.
4. Factor detail panels remain hidden.
5. The factor buttons and connector lines remain in their inactive states.

### Everyday Practices

Each side panel contains three practice cards. A practice card button:

- Displays the practice title and suggested action
- Uses `aria-expanded` to communicate its disclosure state
- Uses `aria-controls` to reference its detail element
- Toggles the corresponding detail text and research link
- Preserves panel scroll position
- Restores keyboard focus after the card is re-rendered

At most one practice is expanded at a time within a panel. Activating the open practice closes it.

### Factor Details

Selecting a factor:

1. Closes the existing factor detail state.
2. Restores both default practice panels.
3. Activates the selected factor button.
4. Highlights the matching SVG connector.
5. Reads the factor's data object.
6. Renders a factor-specific evidence chart with its measure, date, limitations,
   and source link.
7. Renders the title, project weight, introduction, sections, caution, source,
   and resource links.
8. Places the content in the configured left or right panel.

Factor weights represent project-assigned index categories. They are not
statistically measured percentages of happiness caused by each factor. The
charts use separate external measures and clearly identify their populations,
years, units, and limitations; they do not validate or calculate those weights.

### Evidence chart sources

- [Our World in Data: life satisfaction vs. GDP per capita](https://ourworldindata.org/grapher/gdp-vs-happiness) — selected 2023 country observations.
- [WHO: depression](https://www.who.int/news-room/fact-sheets/detail/depression) — adult prevalence estimates, including sex-specific rates, for 2023.
- [WHO: social isolation and loneliness](https://www.who.int/teams/social-determinants-of-health/demographic-change-and-healthy-ageing/social-isolation-and-loneliness) — global and older-adult loneliness estimates.
- [CDC: About Sleep](https://www.cdc.gov/sleep/about/index.html) — age-specific sleep recommendations.
- [ILO: Generative AI and Jobs](https://www.ilo.org/publications/generative-ai-and-jobs-global-analysis-potential-effects-job-quantity-and) — modeled employment exposure estimates, published 2023.

### Desktop Interaction

On devices that support hover:

- Moving the pointer over a factor opens it.
- Moving the pointer outside the dashboard closes it unless keyboard focus is actively inside the dashboard.
- Keyboard focus on a factor opens it when it is detected as visible keyboard focus.
- The close button, pointer exit, focus exit, and Escape key can close the open panel.

### Touch Interaction

On touch or hover-none devices:

- Tapping a factor button toggles its detail panel.
- Tapping the active factor again closes it.
- Tapping another factor switches to that factor.
- The close button provides an explicit dismissal control.

### Accessibility

The interface includes:

- Semantic HTML landmarks
- Native `<button>` elements
- `aria-expanded` for practice and factor disclosure
- `aria-pressed` for active factor selection
- `aria-controls` for relationships between controls and panels
- `aria-live="polite"` on dynamic panels
- Visible keyboard focus styles
- External-link protection with `noopener noreferrer`
- Decorative SVG icons marked with `aria-hidden="true"`
- A reduced-motion mode that removes connector blinking

## Data Model

### Factor Object

Each entry in the `factors` object contains:

- `side`: Target panel (`left` or `right`)
- `name`: Factor display name
- `weight`: Project-assigned percentage
- `title`: Detailed article title
- `intro`: Overview paragraph
- `sections`: Ordered `[heading, text]` pairs
- `note`: Research caution or interpretation
- `resources`: External research titles, URLs, and descriptions
- `visual`: Chart type, source data values, displayed units, and interpretation
  note for the factor's evidence graphic.
- Optional `sourceLabel` and `sourceUrl` overrides

If a factor has no custom source, JavaScript uses the page-wide `sourceUrl` and the default Our World in Data source label.

### Practice Object

Each entry in the `practices` object contains:

- `id`: Stable expansion and DOM identifier
- `title`: Practice heading
- `action`: Suggested user action
- `why`: Explanatory paragraph
- `source`: Resource name
- `url`: External research link

## Responsive Behavior

At widths above 1100px, the dashboard uses a three-column layout:

```text
left panel | factor universe | right panel
```

Between 850px and 1100px, the side columns narrow while the universe remains centered.

Below 850px:

- The universe moves to the first grid row.
- The left and right panels move to the second row.
- Universe height is constrained to preserve usable viewport space.
- Panel and heading padding are reduced.

## Running the Project

No build step or dependency installation is required.

Open `index.html` directly in a modern browser, or serve the directory with a simple local HTTP server.

For example, if Python is available:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

The project should be opened through a web server if browser security policy or future development features require HTTP URLs.

## Extending the Project

### Adding a Factor

1. Add a factor object to `factors` in `script.js`.
2. Set a valid `side` value of `left` or `right`.
3. Add a factor button to `index.html` with a matching `data-factor`.
4. Set `aria-controls` to the matching panel.
5. Add an SVG `<line>` with the same `data-factor` value.
6. Add a CSS class for the button position and adjust responsive styles if needed.

### Adding a Practice

1. Add an object to the `left` or `right` array in `practices`.
2. Use a unique `id`.
3. Provide a title, action, explanation, source, and URL.
4. The existing render function will generate the card and attach interaction behavior automatically.

### Updating Styles

- Add or change shared colors through the `:root` variables in `index.html`.
- Update the desktop grid or breakpoints in the `.dashboard` and `@media` sections.
- Adjust factor positions through the individual `.factor-*` classes.
- Update active visual states through `.factor-btn.is-active` and `.network-lines line.is-active`.

## Maintenance Notes

- Keep `data-factor` values consistent across HTML buttons, SVG lines, and JavaScript content keys.
- Preserve each practice `id` as a unique identifier.
- Keep external links protected by `target="_blank"` and `rel="noopener noreferrer"`.
- Review factor content carefully when adding a source: project weights are not validated causal estimates.
- Test all interactions after layout changes, particularly pointer leave, keyboard focus, and touch toggling.
- Re-test desktop and narrow viewport layouts with content panels open and practice cards expanded.

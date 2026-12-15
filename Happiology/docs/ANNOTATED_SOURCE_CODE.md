# HAPPIOLOGY — Annotated Source Code

## Purpose

This document explains the browser-based program as implemented in
`index.html` and `script.js`. It is organized to let a school reviewer follow
the page structure, content model, rendering logic, and interaction logic.

## Runtime overview

1. The browser loads `index.html`, including the embedded layout and styles.
2. `script.js` loads after the complete HTML structure.
3. The top-left site menu provides Home, About, and More options. About opens
   an in-page dialog; More opens community activity ideas and Dallas-area
   event, recreation, library, and volunteer directories.
4. `script.js` creates both everyday-practice panels.
5. A factor button is activated by pointer hover, keyboard focus, or touch/click.
6. The matching factor object supplies data for the panel.
7. A factor-specific evidence chart is rendered with a source link and
   interpretation note.
8. The selected button and SVG connector receive active states.
9. Close, Escape, pointer exit, or focus exit restores the practice panels.

## `index.html` structure

The HTML has three main regions:

```html
<nav class="site-menu" aria-label="Site navigation">
    <button id="siteMenuToggle" aria-controls="siteMenuPanel"
            aria-expanded="false">☰</button>
    <div id="siteMenuPanel" hidden>
        <a href="index.html">Home</a>
        <a href="#aboutContent" data-site-page="about">About</a>
        <a href="#moreContent" data-site-page="more">More</a>
    </div>
</nav>

<dialog id="siteContentDialog" aria-labelledby="aboutTitle">
    <section id="aboutContent">About content</section>
    <section id="moreContent" hidden>
        <!-- Activity ideas and links to current Dallas-area directories -->
    </section>
</dialog>

<header>
    <!-- HAPPIOLOGY title and subtitle -->
</header>

<main class="dashboard" id="dashboard">
    <aside class="factor-panel factor-panel--left"
           id="left-panel" aria-live="polite" hidden></aside>

    <div class="universe-container">
        <svg class="network-lines" aria-hidden="true" viewBox="0 0 550 550">
            <!-- One line for each data-factor value -->
        </svg>

        <div class="central-smile">
            <!-- Decorative human-brain visual anchor -->
        </div>

        <button class="factor-btn factor-economic"
                data-factor="economic"
                aria-controls="right-panel"
                aria-expanded="false"
                aria-pressed="false">Economic <span>35%</span></button>
        <!-- Economic, Psychological, Social, Biological, and AI buttons follow -->
    </div>

    <aside class="factor-panel factor-panel--right"
           id="right-panel" aria-live="polite" hidden></aside>
</main>

<script src="script.js"></script>
```

**Key HTML relationships**

- `data-factor` links each `<button>` and SVG `<line>` to a factor key in
  `script.js`.
- `data-factor="economic"` therefore joins:
  `.factor-economic`, `factors.economic`, and `.network-lines line[data-factor="economic"]`.
- `aria-controls="right-panel"` and `aria-controls="left-panel"` identify the
  side where each factor's detail is rendered.
- The `hidden` attribute leaves both factor/detail containers out of the
  initial view. JavaScript renders practice cards into both containers instead.
- `aria-live="polite"` tells assistive technology that replacing a panel is
  an important but non-interrupting update.

## Embedded CSS behavior

The `<style>` block in `index.html` controls presentation:

- CSS custom properties define shared glass, text, and glow colors.
- `.dashboard` is a three-column desktop grid:
  left panel / central universe / right panel.
- `.factor-panel` supplies independent vertical scrolling and glass styling.
- `.universe-container` creates a square percentage-based coordinate system.
- `.factor-*` classes place each circular button in the radial layout.
- `.site-menu` and `.site-menu-panel` position the three-option menu at the
  top-left. Home returns to the dashboard, About opens the project overview,
  and More opens activity ideas with links to current Dallas-area event and
  activity directories. JavaScript displays the selected dialog section and
  updates its accessible title. The button updates `aria-expanded`, and Escape
  closes the menu or dialog.
- `.network-lines line` draws the inactive dashed connectors.
- `.network-lines line.is-active` changes the matching connector to a cyan,
  glowing, briefly blinking line.
- The `@media (max-width: 850px)` rule changes the grid to a universe row
  above two narrower panel rows.
- `@media (prefers-reduced-motion: reduce)` disables the active line animation.
- `.evidence-chart` styles the source-linked bar and scatter visualizations
  inside factor detail panels.
- The factor bubble centers use a shared radial distance, keeping the visible
  connector gaps equal.

## Evidence charts and source data

Each factor object includes a `visual` record with a chart type, values,
display labels, source URL, and an interpretation note. The rendering function
builds a scatterplot for the Our World in Data income/life-evaluation snapshot
and proportional bars for the WHO, CDC, and ILO measures. Values and units are
displayed alongside each chart. The WHO depression visual is explicitly
identified as a mental-health indicator, not a happiness score. CDC sleep
values are recommendations, and ILO AI exposure values are modeled potential
effects—not observed job losses.

The charts provide context for the factor topics. They do not determine the
project-assigned weights and do not claim that a correlation is causal. The
economic chart uses selected 2023 country values from the cited Our World in
Data dataset, which draws on World Happiness Report life-evaluation data and
World Bank GDP-per-capita data.

Sources shown in the factor panels:

- [Our World in Data: life satisfaction vs. GDP per capita](https://ourworldindata.org/grapher/gdp-vs-happiness)
- [WHO: depression](https://www.who.int/news-room/fact-sheets/detail/depression)
- [WHO: social isolation and loneliness](https://www.who.int/teams/social-determinants-of-health/demographic-change-and-healthy-ageing/social-isolation-and-loneliness)
- [CDC: About Sleep](https://www.cdc.gov/sleep/about/index.html)
- [ILO: Generative AI and Jobs](https://www.ilo.org/publications/generative-ai-and-jobs-global-analysis-potential-effects-job-quantity-and)

## `script.js` — annotated copy

The following is a code-focused reading of the original script. Comments explain
how each section contributes to the workflow. The complete executable source
remains in the project's `script.js`.

```javascript
/*
 * Shared fallback citation.
 * This URL is used unless a selected factor declares sourceLabel/sourceUrl.
 */
const sourceUrl =
    "https://ourworldindata.org/happiness-and-life-satisfaction";

/*
 * Factor content model.
 * The object key is matched to the button and connector data-factor value.
 * side chooses the left or right aside.
 * sections stores ordered [heading, paragraph] pairs.
 * visual stores a sourced chart specification and interpretation note.
 * resources stores external research records.
 */
const factors = {
    economic: {
        side: "right",
        name: "Economic",
        weight: "35%",
        title: "Wealth, financial security, and life evaluation",
        intro: "Economic conditions are assigned the largest project weight at 35%.",
        sections: [
            ["National wealth and life satisfaction", "Higher GDP per person tends..."],
            // Remaining [heading, text] pairs explain the economic factor.
        ],
        note: "The 35% is a project-assigned index weight.",
        visual: {
            type: "scatter",
            title: "Income and life evaluation",
            source: "Our World in Data",
            url: "https://ourworldindata.org/grapher/gdp-vs-happiness",
            data: [
                // Selected 2023 country observations with GDP and life evaluation.
            ]
        },
        resources: [
            {
                title: "Happiness Research Institute: WALY",
                url: "https://www.happinessresearchinstitute.com/waly",
                description: "Well-being impacts across policy areas."
            }
        ]
    }
    // psychological, social, biological, and ai have the same structure.
};

/*
 * Everyday-practice content model.
 * left/right determine the initial side, and id is the stable DOM/ARIA suffix.
 */
const practices = {
    left: [
        {
            id: "nature",
            title: "Immerse yourself in nature",
            action: "Take a 20-30 minute walk or sit in a green space.",
            why: "Time in nature may help reduce stress and restore attention.",
            source: "Association for Psychological Science",
            url: "https://www.psychologicalscience.org/"
        }
        // Creative and community practices follow.
    ],
    right: [
        {
            id: "sleep",
            title: "Protect a steady sleep rhythm",
            action: "Keep a consistent sleep-wake schedule.",
            why: "Regular sleep supports mood and cognitive functioning.",
            source: "Centers for Disease Control and Prevention",
            url: "https://www.cdc.gov/sleep/about/index.html"
        }
        // Gratitude and purpose practices follow.
    ]
};
```

This code model is data-first: `factors` and `practices` hold copy while
rendering functions below decide HTML, state, and event behavior.

```javascript
// Cache elements that are updated repeatedly.
const dashboard = document.getElementById("dashboard");
const panels = {
    left: document.getElementById("left-panel"),
    right: document.getElementById("right-panel")
};
const factorButtons =
    [...document.querySelectorAll(".factor-btn")];
const factorLines =
    [...document.querySelectorAll(".network-lines line")];

// Record at most one expanded practice on each side.
const expandedPractices = { left: null, right: null };
// Record the currently displayed factor; null means practice mode.
let openFactor = null;
```

`renderPracticePanel(side, preserveScroll)` maps the selected side's practice
array into cards. `expanded` comes from `expandedPractices[side]`, so at most one
card per side is open. Replacing `panel.innerHTML` rebuilds the panel, while
the scroll position is restored and the reconstructed toggle receives focus.

```javascript
function renderPracticePanel(side, preserveScroll = false) {
    const panel = panels[side];
    const scrollTop = preserveScroll ? panel.scrollTop : 0;

    const cards = practices[side].map(practice => {
        const expanded =
            expandedPractices[side] === practice.id;

        return `
            <article class="practice-card">
                <button class="practice-toggle" type="button"
                        aria-label="${practice.title}. ${practice.action}"
                        aria-expanded="${expanded}"
                        aria-controls="practice-${practice.id}">
                    <span class="practice-title">${practice.title}</span>
                    <span class="practice-action">${practice.action}</span>
                </button>
                <div class="practice-detail"
                     id="practice-${practice.id}"
                     ${expanded ? "" : " hidden"}>
                    <p>${practice.why}</p>
                    <a href="${practice.url}" target="_blank"
                       rel="noopener noreferrer">
                        Research link: ${practice.source}
                    </a>
                </div>
            </article>`;
    }).join("");

    panel.innerHTML = `
        <div class="panel-heading">
            <p class="panel-kicker">Everyday practices</p>
            <p class="panel-weight">Small steps for well-being</p>
        </div>
        <div class="practice-list">${cards}</div>`;

    panel.hidden = false;
    panel.setAttribute(
        "aria-label",
        "Everyday well-being practices"
    );
    panel.scrollTop = scrollTop;

    panel.querySelectorAll(".practice-toggle").forEach(button => {
        button.addEventListener("click", () => {
            const practice =
                button.getAttribute("aria-controls")
                    .replace("practice-", "");

            expandedPractices[side] =
                expandedPractices[side] === practice
                    ? null
                    : practice;

            renderPracticePanel(side, true);
            panel.querySelector(
                `[aria-controls="practice-${practice}"]`
            ).focus();
        });
    });
}

function renderPracticePanels() {
    renderPracticePanel("left");
    renderPracticePanel("right");
}
```

The click handler extracts a practice ID from `aria-controls`, toggles the
stored ID, rerenders that side, and returns focus to the same control. A second
click on an open card stores `null` and closes it.

```javascript
/*
 * Return to practice mode.
 * closePanel deliberately does nothing if no factor is open.
 */
function closePanel() {
    if (!openFactor) {
        return;
    }

    renderPracticePanels();
    dashboard.classList.remove(
        "has-left-panel",
        "has-right-panel"
    );
    factorButtons.forEach(button =>
        button.setAttribute("aria-expanded", "false")
    );
    openFactor = null;
    selectFactor(null);
}

/*
 * Update all factor buttons and connector lines for one factor.
 * Passing null removes every active state.
 */
function selectFactor(factor) {
    factorButtons.forEach(button => {
        const active =
            button.dataset.factor === factor;

        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    factorLines.forEach(line => {
        line.classList.toggle(
            "is-active",
            line.dataset.factor === factor
        );
    });
}
```

`openFactor` is the only state variable for the selected factor. The guard in
`closePanel` prevents unnecessary rerendering while practice mode is active.

```javascript
/*
 * Build and insert the selected factor's detail article.
 * details.sections and details.resources are mapped into semantic HTML.
 */
function renderFactor(factor) {
    const details = factors[factor];
    const panel = panels[details.side];

    panel.setAttribute(
        "aria-label",
        `${details.name} factor research`
    );

    const sections = details.sections
        .map(([heading, text]) => `
            <section>
                <h3>${heading}</h3>
                <p>${text}</p>
            </section>`)
        .join("");

    const resources = details.resources
        .map(resource => `
            <li>
                <a href="${resource.url}" target="_blank"
                   rel="noopener noreferrer">
                    ${resource.title}
                </a>
                <p>${resource.description}</p>
            </li>`)
        .join("");

    panel.innerHTML = `
        <div class="panel-heading">
            <p class="panel-kicker">${details.name} factor</p>
            <p class="panel-weight">
                ${details.weight} project-assigned index weight
            </p>
            <button class="panel-close" type="button"
                    aria-label="Close factor details">&times;</button>
        </div>
        <article class="panel-content">
            <h2 tabindex="-1">${details.title}</h2>
            <p class="panel-lead">${details.intro}</p>
            ${sections}
            <p class="panel-note">
                <strong>Research note:</strong> ${details.note}
            </p>
            <p class="panel-source">
                <a href="${details.sourceUrl || sourceUrl}"
                   target="_blank" rel="noopener noreferrer">
                    ${details.sourceLabel ||
                      "Source: Our World in Data — Happiness and Life Satisfaction"}
                </a>
            </p>
            <section class="panel-resources">
                <h3>More research</h3>
                <ul>${resources}</ul>
            </section>
        </article>`;

    panel.hidden = false;
    panel.scrollTop = 0;
    dashboard.classList.add(
        `has-${details.side}-panel`
    );
    panel.querySelector(".panel-close")
        .addEventListener("click", closePanel);
    openFactor = factor;
}
```

The factor-specific `sourceUrl/sourceLabel` are preferred. When absent, the
page-wide `sourceUrl` and fallback label are used. Every external link includes
`noopener noreferrer` for safe opening in a new tab.

```javascript
/*
 * Open a factor unless it is already open.
 * closePanel restores practices and clears old state, then the new factor
 * is highlighted and rendered.
 */
function showFactor(factor) {
    if (openFactor === factor) {
        return;
    }

    closePanel();
    selectFactor(factor);
    renderFactor(factor);

    factorButtons
        .find(button =>
            button.dataset.factor === factor
        )
        .setAttribute("aria-expanded", "true");
}

/*
 * Touch-style toggle: selecting the open factor closes it.
 */
function toggleFactor(factor) {
    if (openFactor === factor) {
        closePanel();
        return;
    }

    showFactor(factor);
}
```

```javascript
/*
 * Attach factor activation events.
 * pointerenter opens for non-touch pointers.
 * focus opens for visible keyboard focus.
 * click toggles only on hover:none/touch devices.
 * event.detail !== 0 excludes synthetic/keyboard-generated clicks.
 */
factorButtons.forEach(button => {
    button.addEventListener("pointerenter", event => {
        if (event.pointerType !== "touch") {
            showFactor(button.dataset.factor);
        }
    });

    button.addEventListener("focus", () => {
        if (button.matches(":focus-visible")) {
            showFactor(button.dataset.factor);
        }
    });

    button.addEventListener("click", event => {
        if (window.matchMedia("(hover: none)").matches &&
            event.detail !== 0) {
            toggleFactor(button.dataset.factor);
        }
    });
});

// Non-touch pointer exit closes unless focus remains visibly inside.
dashboard.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch" &&
        !dashboard.querySelector(":focus-visible")) {
        closePanel();
    }
});

// Closing focus: close if focus leaves the dashboard
// and the pointer is not holding the dashboard open with :hover.
dashboard.addEventListener("focusout", event => {
    if (!dashboard.contains(event.relatedTarget) &&
        !dashboard.matches(":hover")) {
        closePanel();
    }
});

// Initial state: both practice panels are visible.
renderPracticePanels();

// Escape closes factor details from anywhere.
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && openFactor) {
        closePanel();
    }
});
```

## Factor routing

| Factor key | Button / weight | Content side |
|---|---:|---|
| `economic` | Economic / 35% | Right |
| `psychological` | Psychological / 25% | Right |
| `social` | Social / 20% | Right |
| `biological` | Biological / 12% | Left |
| `ai` | AI Impact / 8% | Left |

This routing is declared by `details.side` inside `factors`, while the HTML
buttons declare the corresponding `aria-controls` target.

## State and control summary

| State or element | Meaning |
|---|---|
| `openFactor === null` | Practice panels are visible; no factor details are open |
| `openFactor === "economic"` | Economic details replace the right practice panel |
| `expandedPractices.left` | ID of the open left practice, or `null` |
| `expandedPractices.right` | ID of the open right practice, or `null` |
| `.is-active` on button | Currently selected factor control |
| `.is-active` on SVG line | Connector for the selected factor |
| `aria-expanded="true"` | Factor/practice control is disclosed |
| `aria-pressed="true"` | Factor button is selected |

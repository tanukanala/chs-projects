/*
 * Page-wide research source.
 * This value is used as the fallback citation whenever a factor does not provide
 * a custom source label or source URL in its own configuration object.
 */
const sourceUrl = "https://ourworldindata.org/happiness-and-life-satisfaction";

/*
 * Central content model for the five happiness factors.
 * Each factor object is separate from the DOM: it supplies the displayed name,
 * project weight, explanatory sections, cautions, and research links. Keeping
 * this data together makes it possible to update the dashboard copy without
 * changing the rendering or event-handling functions below.
 *
 * `side` determines which of the two surrounding panels receives the content.
 * `sections` is an array of [heading, paragraph] pairs rendered in order.
 * `resources` is mapped into the "More research" list.
 */
const factors = {
    // Economic: the largest project-assigned weight and the most financially oriented research themes.
    economic: {
        side: "right",
        name: "Economic",
        weight: "35%",
        title: "Wealth, financial security, and life evaluation",
        intro: "Economic conditions are assigned the largest project weight at 35%. Research links income and national wealth with life satisfaction, while also showing why averages and income alone do not tell the whole story.",
        sections: [
            ["National wealth and life satisfaction", "Across countries, higher GDP per person tends to accompany higher average life-satisfaction scores, often measured with the 0–10 Cantril Ladder. Wealth can support services and security, but the relationship is correlational, and national averages can conceal inequality and hardship."],
            ["Personal income and financial agency", "Within countries, people with higher incomes generally report greater life satisfaction. Financial resources can widen choices and help households manage unexpected costs, but income is only one part of well-being and its association varies with a person's starting circumstances."],
            ["Financial security and diminishing gains", "The Happiness Research Institute's WALY overview notes that the well-being gain from additional income depends on starting income and tends to diminish as income rises. This is not a universal point where money stops mattering; financial stability and exposure to unexpected costs are useful measures in their own right."],
            ["Growth and the Easterlin debate", "Cross-country income correlations and changes within a country over time answer different questions. Economic growth and average happiness do not rise together in every place or period, and national averages can hide inequality. This nuance is central to the Easterlin debate."],
            ["Work security and technological change", "Unemployment can have persistent effects on life satisfaction, linking economic security with work and identity. Whether AI-related automation changes job security, income, or occupational identity is a project research question—not an established effect for every worker."]
        ],
        note: "The 35% is a project-assigned index weight, not the percentage of happiness caused by income or an estimate from the cited research.",
        visual: {
            type: "scatter",
            title: "Income and life evaluation",
            subtitle: "Selected countries, 2023 · PPP-adjusted GDP per person and 0–10 life evaluation",
            note: "Higher income often accompanies higher life evaluation across countries, but this relationship is correlational—not proof that income alone causes happiness.",
            source: "Our World in Data · World Happiness Report and World Bank data",
            url: "https://ourworldindata.org/grapher/gdp-vs-happiness",
            data: [
                { label: "Afghanistan", gdp: 1984, satisfaction: 1.721, dx: 7, dy: 13 },
                { label: "India", gdp: 8871, satisfaction: 4.054, dx: -25, dy: -9 },
                { label: "Brazil", gdp: 19080, satisfaction: 6.272, dx: -28, dy: -9 },
                { label: "Finland", gdp: 56052, satisfaction: 7.741, dx: -25, dy: -12 },
                { label: "United States", gdp: 74352, satisfaction: 6.725, dx: -44, dy: 18 }
            ]
        },
        resources: [
            {
                title: "Happiness Research Institute: WALY",
                url: "https://www.happinessresearchinstitute.com/waly",
                description: "An overview of measuring well-being impacts across policy areas, including the diminishing well-being returns of additional income."
            }
        ]
    },
    // Psychological: flourishing models, affect, resilience, and engagement.
    psychological: {
        side: "right",
        name: "Psychological",
        weight: "25%",
        title: "Flourishing, resilience, and flow states",
        intro: "The Psychological Factor looks beyond a momentary feeling of happiness to flourishing: how people feel, evaluate their lives, build resilience, and become deeply engaged in meaningful activity.",
        sections: [
            ["Flourishing through PERMA", "Martin Seligman's PERMA framework describes five distinct routes to well-being: Positive Emotion (such as joy, gratitude, and hope); Engagement (using attention and strengths in an activity); Relationships (connection and support); Meaning and Mattering (purpose and feeling valued); and Accomplishment (mastery and reaching goals). It is a framework for understanding flourishing, not a diagnostic test or a requirement that everyone value each element equally."],
            ["Affective experience and life evaluation", "Affective well-being concerns everyday emotions, including both positive and difficult feelings. Evaluative well-being asks people to reflect on their life overall, for example with a Cantril Ladder rating. The measures are related but distinct, so using both gives a fuller picture than treating one answer as all of happiness."],
            ["Resilience and adaptation", "Well-being often changes around major life events, and many people adapt over time. Recovery is not automatic or identical for everyone: unemployment and other sustained stressors can have lasting effects. Adaptation should not be mistaken for proof that hardship has no long-term impact."],
            ["Flow, engagement, and challenge", "Flow describes deep absorption in an activity. It is often associated with a good match between a person's skills and a challenging task, clear goals, and feedback. Claims about a precise neurotransmitter sequence or a specific brain region temporarily shutting down remain hypotheses, not established measures of flow."],
            ["Flow as a working cycle", "Some applied models describe struggle, release, flow, and recovery as phases around demanding work. Treat this as a practical framework rather than a universal sequence; measure engagement, challenge-skill fit, and recovery directly instead of inferring a neurochemical state."]
        ],
        note: "The PERMA and flow concepts help organize research questions; they do not replace validated measures of well-being or mental health.",
        visual: {
            type: "bars",
            title: "Depression prevalence is not a happiness score",
            subtitle: "Estimated adult depression prevalence, 2023",
            unit: "Percent of adults",
            scaleMax: 7,
            note: "Depression is a mental-health condition, not the opposite of happiness. These population estimates describe one aspect of psychological health, not an individual's well-being.",
            source: "World Health Organization · Depressive disorder",
            url: "https://www.who.int/news-room/fact-sheets/detail/depression",
            data: [
                { label: "Men", value: 4.1, display: "4.1%", color: "#38bdf8" },
                { label: "Adults overall", value: 5.2, display: "5.2%", color: "#8b5cf6" },
                { label: "Women", value: 6.2, display: "6.2%", color: "#f472b6" }
            ]
        },
        resources: [
            {
                title: "University of Pennsylvania: PERMA theory of well-being",
                url: "https://ppc.sas.upenn.edu/learn-more/perma-theory-well-being-and-perma-workshops",
                description: "An overview of Seligman's five building blocks of flourishing, including engagement and flow."
            },
            {
                title: "Greater Good: Well-being and longevity",
                url: "https://greatergood.berkeley.edu/article/item/Can_wellbeing_give_you_two_more_years",
                description: "A summary of a 99-study longitudinal meta-analysis relating well-being to lifespan, while distinguishing well-being from mental health symptoms."
            },
            {
                title: "Association for Psychological Science",
                url: "https://www.psychologicalscience.org/",
                description: "A research hub for scientific psychology, including current research coverage and peer-reviewed journals."
            }
        ]
    },
    // Social: community, belonging, trust, and recognition.
    social: {
        side: "right",
        name: "Social",
        weight: "20%",
        title: "Social capital, community, and recognition",
        intro: "The Social Factor examines how relationships, trust, community networks, culture, and a sense of belonging shape well-being. These connections can support people, but should be measured rather than assumed.",
        sections: [
            ["Social capital and community cohesion", "Social capital is a useful way to describe networks, trust, and reciprocity that help communities work together. Robert Putnam's research on civic life brought this idea to broad attention. Trust and social connection are associated with well-being, but those associations do not prove that any single relationship causes happiness."],
            ["Belonging and support", "Supportive relationships and community participation may help people feel connected and less isolated. The Happiness Research Institute's Bifrost evaluation examines whether youth community activities support connection; consult the report for its results rather than assuming an effect."],
            ["Culture and freedom of choice", "Countries with similar economic circumstances can report different life satisfaction. Culture, history, and perceived freedom to shape one's life may contribute to these differences, though the causal pathways are not fully established."],
            ["Recognition and AI", "Feeling valued at work or in a community is a useful research dimension related to belonging and mattering. Whether automated feedback or reduced human collaboration weakens recognition is a hypothesis to test, not an established consequence of AI."]
        ],
        note: "Social capital is broader than any one measure. Track connection, trust, belonging, and perceived support separately where possible.",
        visual: {
            type: "bars",
            title: "Loneliness affects people across age groups",
            subtitle: "Estimated share experiencing loneliness",
            unit: "Percent",
            scaleMax: 20,
            note: "The overall estimate and older-adult estimate refer to different population groups. Loneliness is a reported experience; it is not the same as living alone or having a small network.",
            source: "World Health Organization · Social isolation and loneliness",
            url: "https://www.who.int/teams/social-determinants-of-health/demographic-change-and-healthy-ageing/social-isolation-and-loneliness",
            data: [
                { label: "People worldwide", value: 16, display: "16% · about 1 in 6", color: "#fb7185" },
                { label: "Older people", value: 11.8, display: "11.8%", color: "#f59e0b" }
            ]
        },
        resources: [
            {
                title: "Harvard Kennedy School: Robert D. Putnam",
                url: "https://www.hks.harvard.edu/faculty/robert-d-putnam",
                description: "Background on Putnam's research on community, civic life, and social capital, including Bowling Alone."
            },
            {
                title: "Greater Good: Positive psychology and public policy",
                url: "https://greatergood.berkeley.edu/article/item/how_to_bring_more_psychology_research_into_public_policy",
                description: "Discusses measuring well-being in policy and the relationship between trust, community, and flourishing."
            },
            {
                title: "Happiness Research Institute: Bifrost community evaluation",
                url: "https://landsforeningenbifrost.dk/wp-content/uploads/2025/11/Final-report_Oct82025-lykkeforskningsinsittuttet-fantastiske-faellesskaber.pdf",
                description: "An evaluation of youth community activities that examines social connection and isolation; the report should be consulted for its findings."
            }
        ]
    },
    // Biological: health, genetics, sleep, and physiological context.
    biological: {
        side: "left",
        name: "Biological",
        weight: "12%",
        title: "Genetics, health, and physiological baselines",
        intro: "The Biological Factor considers physical health and individual differences that may shape well-being over time. Biology matters, but it does not fix a person's happiness or make life experiences irrelevant.",
        sections: [
            ["Genetic and environmental influences", "A 2022 World Happiness Report chapter reviews twin and family studies and estimates that genetic differences account for roughly 30–40% of variation in happiness in the populations studied, largely samples of European ancestry. This is a population statistic, not the share of one person's happiness fixed by genes; genetic and environmental influences interact."],
            ["Physical health and longevity", "Across countries, higher life expectancy tends to accompany higher life satisfaction. Greater Good also summarizes a meta-analysis of 99 longitudinal studies that found higher well-being associated with longer life, even when accounting for mental health symptoms. The mechanisms remain uncertain, and social and economic conditions matter too."],
            ["Sleep, activity, and stress", "Sleep quality, physical activity, nutrition, and chronic stress are possible health measures for future research. Their effects vary across people and circumstances; avoid reducing well-being to a single neurotransmitter level or a universal biological set point."],
            ["Technology as a research question", "Whether work demands, surveillance, or automation-related anxiety disrupt sleep or health should be measured directly. These are possible pathways linking AI and biology, not established outcomes for all users."]
        ],
        note: "Heritability describes variation within studied populations, not an individual's destiny. The 12% is this project's factor weight, not a genetic estimate.",
        visual: {
            type: "bars",
            title: "Recommended sleep varies by age",
            subtitle: "Daily hours of sleep recommended by CDC guidance",
            unit: "Minimum recommended hours",
            scaleMax: 10,
            note: "These are health recommendations, not measured sleep averages. CDC cites consensus guidance; individual needs and sleep quality also matter.",
            source: "U.S. Centers for Disease Control and Prevention · About Sleep",
            url: "https://www.cdc.gov/sleep/about/index.html",
            data: [
                { label: "Teens · 13–17", value: 8, display: "8–10 hours", color: "#a78bfa" },
                { label: "Adults · 18–60", value: 7, display: "7+ hours", color: "#38bdf8" },
                { label: "Adults · 61–64", value: 7, display: "7–9 hours", color: "#34d399" },
                { label: "Adults · 65+", value: 7, display: "7–8 hours", color: "#fbbf24" }
            ]
        },
        resources: [
            {
                title: "Greater Good: Well-being and longevity",
                url: "https://greatergood.berkeley.edu/article/item/Can_wellbeing_give_you_two_more_years",
                description: "Explains a longitudinal research synthesis connecting well-being measures with lifespan."
            },
            {
                title: "World Happiness Report 2022: Biological basis for happiness",
                url: "https://www.worldhappiness.report/ed/2022/exploring-the-biological-basis-for-happiness/",
                description: "Reviews twin and family research on genetic differences, environmental experiences, and their interaction in well-being."
            }
        ]
    },
    // AI Impact: a provisional project weight for studying technology-related workplace effects.
    ai: {
        side: "left",
        name: "AI Impact",
        weight: "8%",
        title: "Workplace automation, identity, and human-centric resilience",
        sourceLabel: "Source: Psychology of AI review — University of Illinois Urbana-Champaign",
        sourceUrl: "https://experts.illinois.edu/en/publications/psychology-of-ai-how-ai-impacts-the-way-people-feel-think-and-beh/",
        intro: "The 8% AI Impact Factor is a project research hypothesis. It asks how automation and AI use may interact with workers' security, identity, relationships, and well-being without assuming the effects are always harmful or beneficial.",
        sections: [
            ["Work, income, and occupational identity", "Automation may change particular tasks and jobs, which could affect security, purpose, or professional identity. The Happiness Research Institute describes a survey of 3,700 knowledge workers across 11 countries examining AI use and well-being; survey patterns alone cannot show that AI caused an outcome."],
            ["Psychological pathways", "A 2024 peer-reviewed review by Gizem Yalcin Williams and Sarah Lim surveys research on how AI may affect emotions, cognition, and behavior. It identifies themes and questions for further study rather than one overall effect on happiness."],
            ["Human agency, creativity, and recognition", "A useful research question is whether AI augments people's skills and choices or substitutes for valued work, peer feedback, and human collaboration. Effects on flow, accomplishment, and recognition should be measured rather than presumed."],
            ["Governance and safeguards", "Harvard Kennedy School's discussion frames AI safety as an institutional and societal challenge as well as a technical one, highlighting transparency, accountability, public agency, and resilience."],
            ["Measure both risks and benefits", "Track AI exposure and purpose alongside job quality, autonomy, social connection, stress, and well-being over time. This can test whether different forms of adoption affect people differently."]
        ],
        note: "The 8% is a provisional project weight, not a causal contribution estimated by these sources.",
        visual: {
            type: "bars",
            title: "Potential exposure is not job loss",
            subtitle: "Share of employment potentially exposed to generative AI effects",
            unit: "Percent of employment",
            scaleMax: 15,
            note: "ILO estimates model potential exposure, not observed automation or predicted unemployment. The study finds augmentation is more prevalent than full automation.",
            source: "International Labour Organization · Working Paper 96 (2023)",
            url: "https://www.ilo.org/publications/generative-ai-and-jobs-global-analysis-potential-effects-job-quantity-and",
            data: [
                { label: "Low-income · automation", value: 0.4, display: "0.4%", color: "#f87171" },
                { label: "High-income · automation", value: 5.5, display: "5.5%", color: "#fb923c" },
                { label: "Low-income · augmentation", value: 10.4, display: "10.4%", color: "#2dd4bf" },
                { label: "High-income · augmentation", value: 13.4, display: "13.4%", color: "#60a5fa" }
            ]
        },
        resources: [
            {
                title: "Happiness Research Institute: Work and well-being in the age of AI",
                url: "https://6e3636b7-ad2f-4292-b910-faa23b9c20aa.usrfiles.com/ugd/928487_485f402ec5174b53b46952ac678192e1.pdf",
                description: "A cross-country survey report about AI use and well-being among knowledge workers."
            },
            {
                title: "Harvard Kennedy School: AI governance",
                url: "https://www.hks.harvard.edu/faculty-research/policy-topics/science-technology-data/there-no-textbook-and-there-are-no-old",
                description: "A policy perspective on transparency, accountability, public agency, and societal oversight of AI."
            }
        ]
    }
};

/*
 * Content model for the everyday-practice cards.
 * Cards are grouped by side so each practice remains associated with the panel
 * in which it was initially rendered. Each object contains stable DOM/ARIA
 * identifiers, plain-language actions, explanatory text, and a research source.
 * The practice data itself is presentation content; the render functions below
 * decide the HTML structure, expansion state, and event behavior.
 */
const practices = {
    left: [
        {
            id: "nature",
            title: "Immerse yourself in nature",
            action: "Take a 20-30 minute walk or sit in a green space without your phone.",
            why: "Time in nature may help reduce stress and restore directed attention. Effects differ by setting and person, so avoid assuming a specific prefrontal-cortex or cortisol change.",
            source: "Association for Psychological Science",
            url: "https://www.psychologicalscience.org/"
        },
        {
            id: "creative",
            title: "Try a creative, hands-on hobby",
            action: "Spend an uninterrupted hour painting, playing music, building, writing, or coding.",
            why: "Choose a task that stretches your skills without overwhelming you. A good challenge-skill fit is associated with flow; exact dopamine or norepinephrine surges are not something to assume from the experience.",
            source: "University of Pennsylvania: PERMA and engagement",
            url: "https://ppc.sas.upenn.edu/learn-more/perma-theory-well-being-and-perma-workshops"
        },
        {
            id: "community",
            title: "Create a community ritual",
            action: "Plan a weekly meal, club, team activity, or volunteering session.",
            why: "Regular shared time can strengthen connection, trust, and belonging—social resources associated with well-being. The size of any benefit depends on the person and context.",
            source: "Harvard Kennedy School: Robert D. Putnam",
            url: "https://www.hks.harvard.edu/faculty/robert-d-putnam"
        }
    ],
    right: [
        {
            id: "sleep",
            title: "Protect a steady sleep rhythm",
            action: "Keep a consistent sleep-wake schedule, reduce late-night screen use, and aim for 7-9 hours if you are an adult.",
            why: "Adequate, regular sleep supports mood and cognitive functioning. Sleep needs vary; the adult-hour range is general guidance, not a medical prescription or a neurotransmitter readout.",
            source: "Centers for Disease Control and Prevention: About Sleep",
            url: "https://www.cdc.gov/sleep/about/index.html"
        },
        {
            id: "gratitude",
            title: "Practice gratitude and reframing",
            action: "Write down three specific things you appreciate, or identify one useful lesson in a stressful challenge.",
            why: "Gratitude and cognitive reframing are practices used in positive psychology and may support positive emotion. They do not erase hardship or guarantee a mood change.",
            source: "Greater Good Science Center",
            url: "https://greatergood.berkeley.edu/"
        },
        {
            id: "purpose",
            title: "Build purpose through skill mastery",
            action: "Choose a meaningful, challenging task, learn a skill, and ask a trusted peer for constructive feedback.",
            why: "Purpose, accomplishment, and supportive feedback can make work more engaging. Notice whether the practice helps you; it cannot guarantee lasting satisfaction or prevent workplace stagnation.",
            source: "World Happiness Report",
            url: "https://worldhappiness.report/"
        }
    ]
};

/*
 * Cached DOM references for the elements that JavaScript updates frequently.
 * panels is a keyed lookup for the left and right factor panels, while
 * factorButtons and factorLines provide arrays that can be iterated without
 * repeating DOM queries. Holding these references also avoids stale or
 * expensive searches while pointer, keyboard, or panel interactions occur.
 */
const dashboard = document.getElementById("dashboard");
const panels = {
    left: document.getElementById("left-panel"),
    right: document.getElementById("right-panel")
};
const factorButtons = [...document.querySelectorAll(".factor-btn")];
const factorLines = [...document.querySelectorAll(".network-lines line")];
const siteMenuToggle = document.getElementById("siteMenuToggle");
const siteMenu = document.getElementById("siteMenuPanel");
const siteContentDialog = document.getElementById("siteContentDialog");
const siteContentViews = [...siteContentDialog.querySelectorAll(".site-content-view")];

function setSiteMenuOpen(isOpen) {
    siteMenu.hidden = !isOpen;
    siteMenuToggle.setAttribute("aria-expanded", String(isOpen));
    siteMenuToggle.setAttribute("aria-label", isOpen ? "Close site menu" : "Open site menu");
}

siteMenuToggle.addEventListener("click", () => {
    setSiteMenuOpen(siteMenu.hidden);
});

siteMenu.querySelectorAll("[data-site-page]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        const contentView = siteContentViews.find(view => view.id === `${link.dataset.sitePage}Content`);
        if (!contentView) {
            throw new Error(`Missing content view for site menu page "${link.dataset.sitePage}".`);
        }

        siteContentViews.forEach(view => {
            view.hidden = view !== contentView;
        });
        siteContentDialog.setAttribute("aria-labelledby", contentView.querySelector("h2").id);
        setSiteMenuOpen(false);
        siteContentDialog.showModal();
    });
});

document.getElementById("siteContentClose").addEventListener("click", () => {
    siteContentDialog.close();
});

siteContentDialog.addEventListener("close", () => {
    siteMenuToggle.focus();
});

/*
 * Expansion state for practice cards and the currently open factor panel.
 * `expandedPractices` records at most one open card on each side: a second
 * activation on the same card closes it, and selecting another card replaces it.
 * `openFactor` is the single source of truth for which factor is visible; null
 * means the dashboard is currently showing only the practice panels.
 */
const expandedPractices = { left: null, right: null };
let openFactor = null;

/*
 * Render one side of the everyday-practice interface.
 * - Reads the practice array for the requested side.
 * - Maps each practice to an accessible, expandable card.
 * - Joins the generated markup into one insert instead of patching many nodes.
 * - Restores scroll position when a card is toggled so the panel does not jump.
 *
 * The generated aria-controls value and matching practice-detail id create the
 * ARIA relationship between the toggle button and its expandable content.
 */
function renderPracticePanel(side, preserveScroll = false) {
    const panel = panels[side];
    const scrollTop = preserveScroll ? panel.scrollTop : 0;
    const cards = practices[side].map(practice => {
        const expanded = expandedPractices[side] === practice.id;
        return `
            <article class="practice-card">
                <button class="practice-toggle" type="button" aria-label="${practice.title}. ${practice.action}" aria-expanded="${expanded}" aria-controls="practice-${practice.id}">
                    <span class="practice-title">${practice.title}</span>
                    <span class="practice-action">${practice.action}</span>
                </button>
                <div class="practice-detail" id="practice-${practice.id}"${expanded ? "" : " hidden"}>
                    <p>${practice.why}</p>
                    <a href="${practice.url}" target="_blank" rel="noopener noreferrer">Research link: ${practice.source}</a>
                </div>
            </article>`;
    }).join("");

    panel.innerHTML = `
        <div class="panel-heading">
            <div>
                <p class="panel-kicker">Everyday practices</p>
                <p class="panel-weight">Small steps for well-being</p>
            </div>
        </div>
        <div class="practice-list">${cards}</div>`;
    panel.hidden = false;
    panel.setAttribute("aria-label", "Everyday well-being practices");
    panel.scrollTop = scrollTop;
    panel.querySelectorAll(".practice-toggle").forEach(button => {
        button.addEventListener("click", () => {
            // The aria-controls suffix is also the stable practice id stored in
            // expandedPractices, avoiding a second lookup through the data array.
            const practice = button.getAttribute("aria-controls").replace("practice-", "");
            expandedPractices[side] = expandedPractices[side] === practice ? null : practice;
            renderPracticePanel(side, true);
            // Re-focus the reconstructed button so keyboard users remain at the
            // same control after the innerHTML replacement.
            panel.querySelector(`[aria-controls="practice-${practice}"]`).focus();
        });
    });
}

// Render the default left/right practice cards during page initialization.
function renderPracticePanels() {
    renderPracticePanel("left");
    renderPracticePanel("right");
}

/*
 * Return from a factor detail view to the two everyday-practice panels.
 * This also removes visual panel classes, resets ARIA state on every factor
 * button, clears the active factor, and asks selectFactor to clear all active
 * button/connector highlighting before returning control to the page.
 *
 * The openFactor guard prevents unnecessary DOM work when no factor is open.
 */
function closePanel() {
    if (!openFactor) {
        return;
    }

    renderPracticePanels();
    dashboard.classList.remove("has-left-panel", "has-right-panel");
    factorButtons.forEach(button => button.setAttribute("aria-expanded", "false"));
    openFactor = null;
    selectFactor(null);
}

/*
 * Apply visual and accessibility active states to factor controls.
 * Matching data-factor values are used for both the round buttons and the SVG
 * connector lines. Passing null intentionally clears every active state.
 * aria-pressed communicates the selected state to assistive technologies.
 */
function selectFactor(factor) {
    factorButtons.forEach(button => {
        const active = button.dataset.factor === factor;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    factorLines.forEach(line => {
        line.classList.toggle("is-active", line.dataset.factor === factor);
    });
}

function renderEvidenceChart(visual, factor) {
    const chartId = `evidence-${factor}`;
    const header = `
        <div class="evidence-heading">
            <p class="evidence-kicker">Research snapshot</p>
            <h3 id="${chartId}-heading">${visual.title}</h3>
            <p class="evidence-subtitle">${visual.subtitle}</p>
        </div>`;
    let chart;

    if (visual.type === "scatter") {
        const plot = { left: 42, right: 322, top: 20, bottom: 174 };
        const x = value => plot.left + (
            (Math.log10(value) - Math.log10(1500)) /
            (Math.log10(80000) - Math.log10(1500))
        ) * (plot.right - plot.left);
        const y = value => plot.bottom - (value / 10) * (plot.bottom - plot.top);
        const yTicks = [0, 5, 10].map(value => `
            <line class="evidence-gridline" x1="${plot.left}" y1="${y(value)}" x2="${plot.right}" y2="${y(value)}" />
            <text class="evidence-tick" x="${plot.left - 8}" y="${y(value) + 3}" text-anchor="end">${value}</text>
        `).join("");
        const xTicks = [
            { value: 2000, label: "$2k" },
            { value: 10000, label: "$10k" },
            { value: 50000, label: "$50k" }
        ].map(tick => `
            <line class="evidence-gridline" x1="${x(tick.value)}" y1="${plot.top}" x2="${x(tick.value)}" y2="${plot.bottom}" />
            <text class="evidence-tick" x="${x(tick.value)}" y="${plot.bottom + 16}" text-anchor="middle">${tick.label}</text>
        `).join("");
        const colors = ["#f97316", "#8b5cf6", "#06b6d4", "#10b981", "#ec4899"];
        const points = visual.data.map((point, index) => `
            <g>
                <circle class="evidence-point" cx="${x(point.gdp)}" cy="${y(point.satisfaction)}" r="5" fill="${colors[index % colors.length]}">
                    <title>${point.label}: GDP per capita $${Math.round(point.gdp).toLocaleString()}, life evaluation ${point.satisfaction.toFixed(2)} out of 10</title>
                </circle>
                <text class="evidence-point-label" x="${x(point.gdp) + point.dx}" y="${y(point.satisfaction) + point.dy}">${point.label}</text>
            </g>
        `).join("");
        const dataList = visual.data.map(point => `
            <li><strong>${point.label}</strong> · $${(point.gdp / 1000).toFixed(1)}k · ${point.satisfaction.toFixed(2)}/10</li>
        `).join("");

        chart = `
            <svg class="evidence-scatter" viewBox="0 0 340 205" role="img" aria-labelledby="${chartId}-svg-title ${chartId}-svg-desc">
                <title id="${chartId}-svg-title">${visual.title}</title>
                <desc id="${chartId}-svg-desc">Scatterplot of five countries. The horizontal axis is log-scaled GDP per capita in purchasing-power-adjusted dollars; the vertical axis is average life evaluation from zero to ten. Points are observations, not a causal model.</desc>
                ${yTicks}${xTicks}
                <line class="evidence-axis" x1="${plot.left}" y1="${plot.top}" x2="${plot.left}" y2="${plot.bottom}" />
                <line class="evidence-axis" x1="${plot.left}" y1="${plot.bottom}" x2="${plot.right}" y2="${plot.bottom}" />
                ${points}
                <text class="evidence-tick" x="${(plot.left + plot.right) / 2}" y="202" text-anchor="middle">GDP per capita · PPP-adjusted · log scale</text>
                <text class="evidence-tick" transform="translate(11 98) rotate(-90)" text-anchor="middle">Life evaluation / 10</text>
            </svg>
            <ul class="evidence-data-list" aria-label="Values shown in chart">${dataList}</ul>`;
    } else {
        const bars = visual.data.map(item => {
            const width = Math.min(100, Math.max(0, item.value / visual.scaleMax * 100));
            return `
                <li>
                    <div class="evidence-bar-meta"><span>${item.label}</span><strong>${item.display}</strong></div>
                    <div class="evidence-track" aria-hidden="true">
                        <span class="evidence-fill" style="width: ${width}%; background: ${item.color};"></span>
                    </div>
                </li>`;
        }).join("");

        chart = `<ul class="evidence-bars" aria-label="${visual.unit}">${bars}</ul>`;
    }

    return `
        <figure class="evidence-chart" aria-labelledby="${chartId}-heading">
            ${header}
            ${chart}
            <p class="evidence-note">${visual.note}</p>
            <figcaption class="evidence-source">
                Source: <a href="${visual.url}" target="_blank" rel="noopener noreferrer">${visual.source}</a>
            </figcaption>
        </figure>`;
}

/*
 * Convert a factor data object into complete panel markup.
 * Sections and resources are mapped to semantic HTML in document order, while
 * a factor-specific source is preferred over the page-wide fallback source.
 * The function also updates the panel side/class, resets scrolling, closes any
 * previous control, and records the newly displayed factor.
 */
function renderFactor(factor) {
    const details = factors[factor];
    const panel = panels[details.side];
    panel.setAttribute("aria-label", `${details.name} factor research`);
    const sections = details.sections.map(([heading, text]) =>
        `<section><h3>${heading}</h3><p>${text}</p></section>`
    ).join("");
    const resources = details.resources.map(resource =>
        `<li><a href="${resource.url}" target="_blank" rel="noopener noreferrer">${resource.title}</a><p>${resource.description}</p></li>`
    ).join("");

    panel.innerHTML = `
        <div class="panel-heading">
            <div>
                <p class="panel-kicker">${details.name} factor</p>
                <p class="panel-weight">${details.weight} project-assigned index weight</p>
            </div>
            <button class="panel-close" type="button" aria-label="Close factor details">&times;</button>
        </div>
        <article class="panel-content">
            <h2 tabindex="-1">${details.title}</h2>
            ${renderEvidenceChart(details.visual, factor)}
            <p class="panel-lead">${details.intro}</p>
            ${sections}
            <p class="panel-note"><strong>Research note:</strong> ${details.note}</p>
            <p class="panel-source"><a href="${details.sourceUrl || sourceUrl}" target="_blank" rel="noopener noreferrer">${details.sourceLabel || "Source: Our World in Data — Happiness and Life Satisfaction"}</a></p>
            <section class="panel-resources">
                <h3>More research</h3>
                <ul>${resources}</ul>
            </section>
        </article>`;
    panel.hidden = false;
    panel.scrollTop = 0;
    dashboard.classList.add(`has-${details.side}-panel`);
    panel.querySelector(".panel-close").addEventListener("click", closePanel);
    openFactor = factor;
}

/*
 * Open a new factor while guarding against redundant same-factor work.
 * closePanel first restores the practice cards and clears old visual state,
 * selectFactor then highlights the requested control, and renderFactor inserts
 * and activates the matching research content.
 */
function showFactor(factor) {
    if (openFactor === factor) {
        return;
    }

    closePanel();
    selectFactor(factor);
    renderFactor(factor);
    factorButtons.find(button => button.dataset.factor === factor).setAttribute("aria-expanded", "true");
}

/*
 * Centralized toggle behavior used by direct touch-style activation.
 * Selecting the already-open factor closes it; selecting a different factor
 * opens the replacement through showFactor.
 */
function toggleFactor(factor) {
    if (openFactor === factor) {
        closePanel();
        return;
    }

    showFactor(factor);
}

/*
 * Factor interaction wiring.
 * - Pointer hover opens details for non-touch pointers.
 * - Keyboard focus opens details only for visible keyboard focus.
 * - Click toggles details only for coarse/hover-none devices, preventing the
 *   touch path from duplicating pointer-hover behavior on hybrid devices.
 *
 * event.detail !== 0 excludes synthetic/keyboard-generated clicks on browsers
 * that do not handle focus and click independently.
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
        if (window.matchMedia("(hover: none)").matches && event.detail !== 0) {
            toggleFactor(button.dataset.factor);
        }
    });
});

/*
 * Pointer-leave and focus-leave behavior keep details open only while the
 * dashboard is being actively used. Touch pointer leaves are ignored because
 * touch devices use explicit close/toggle controls, not hover.
 */
dashboard.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch" && !dashboard.querySelector(":focus-visible")) {
        closePanel();
    }
});

/*
 * close the factor panel when keyboard focus leaves the dashboard and the
 * pointer is not holding it open by hovering over the dashboard. This avoids
 * unexpectedly closing a panel while the pointer is simply over the page.
 */
dashboard.addEventListener("focusout", event => {
    if (!dashboard.contains(event.relatedTarget) && !dashboard.matches(":hover")) {
        closePanel();
    }
});

/*
 * Initial page setup.
 * Practice panels are rendered first because they are the default dashboard
 * state. Factor panels remain hidden until a factor button is activated.
 */
renderPracticePanels();

// Escape closes open navigation/content UI before dismissing factor details.
document.addEventListener("keydown", event => {
    if (event.key !== "Escape") {
        return;
    }

    if (siteContentDialog.open) {
        event.preventDefault();
        siteContentDialog.close();
        return;
    }

    if (!siteMenu.hidden) {
        setSiteMenuOpen(false);
        siteMenuToggle.focus();
    }

    if (openFactor) {
        closePanel();
    }
});
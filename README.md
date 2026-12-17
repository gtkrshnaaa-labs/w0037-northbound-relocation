# Northbound Relocation

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock relocation advisory site with a city comparison tool, service notes, insights, and a relocation plan builder.

The product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` with no build step and ships with an unprivileged nginx container and Playwright coverage.

## Design Direction

Quiet consulting atlas with warm paper, navy ink, cobalt signals, hairline grid rules, Instrument Serif headlines, and Public Sans data text. A calm, editorial advisory site: Instrument Serif headlines with italic emphasis, hairline navy rules, a subtle grid-paper hero, tabular city data, square cards without shadows, and restrained cobalt highlights. All visual styling lives in a single bespoke `src/styles/site.css`.

## Features

- Destination comparison tool with two city selects, live data table, and automatic rent verdict.
- Four destination cards linking to a preselected relocation plan.
- Relocation plan builder with destination, household, budget slider, timing, priority checkboxes, live summary, validation, and localStorage persistence.
- Four service ledger rows with scope, deliverables, timeline, and starting fee.
- Three insight articles with pull quotes and related links.
- Six Three.js relocation still-life renders used across hero, services, plan, and insights.

- Bespoke Three.js scene renders captured through headless Chromium and optimized to 720px PNGs.
- Accessibility: skip link, keyboard focus states, live status regions, and automated axe checks.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with editorial hero, coverage strip, destinations preview, method, services preview, insights teaser, and CTA |
| `pages/destinations.html` | City comparison tool, four destination cards, and data notes |
| `pages/services.html` | Four advisory service rows, engagement steps, and who we help |
| `pages/insights.html` | Insights index with three notes |
| `pages/insights/<slug>.html` | Three insight articles with related links |
| `pages/plan.html` | Relocation plan builder with live summary and saved confirmation |

## Local Preview

Open `index.html` directly in a browser, or serve over HTTP:

```bash
python3 -m http.server 4346 --bind 127.0.0.1
```

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

Published on `http://127.0.0.1:4346` by default. Override with `HOST_PORT=4446 ./scripts/sh/deploy.sh`. Other commands: `./scripts/sh/redeploy.sh` and `./scripts/sh/teardown.sh`.

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## Three.js Visual Renders

```bash
npm run render:visuals
```

The renderer is at `scripts/tools/render-visuals.js` with scene builders in `scripts/tools/renderer.js`. Visual metadata lives in `src/data/visuals.data.js`.

## Architecture

```text
w0037-northbound-relocation/
├── index.html
├── pages/
├── assets/images/visuals/
├── src/
│   ├── styles/site.css
│   ├── data/visuals.data.js
│   └── main.js
├── scripts/sh/, scripts/tools/
├── docker/
├── tests/
├── docs/prd.md
├── tasks/
├── package.json, package-lock.json
├── LICENSE
└── README.md
```

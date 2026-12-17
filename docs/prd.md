# Product Requirements Document: Northbound Relocation

- Repository: `w0037-northbound-relocation`
- Sector: Relocation advisory and consulting
- Concept: Relocation advisory with city data comparison, services, insights, and a relocation plan builder
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Quiet consulting atlas with warm paper, navy ink, cobalt signals, hairline grid rules, Instrument Serif headlines, and Public Sans data text

## 1. Product Summary
Northbound Relocation is a design stock relocation advisory site. It presents four destination profiles with a side-by-side comparison tool, four advisory services, three insight articles, and a relocation plan builder with live summary and saved confirmation.

## 2. Goals
- Help visitors compare four cities on rent, groceries, transit, visa route, and settling time.
- Explain the advisory offer clearly with scope, deliverables, timelines, and starting fees.
- Let visitors build a move plan by destination, household, budget, timing, and priorities, then persist the enquiry locally.
- Deliver an editorial, data-led identity that feels like a trusted adviser rather than a moving broker.

## 3. Non-Goals
- No user accounts, payment processing, or backend service in v1.
- No third-party booking, CRM, or analytics integrations.

## 4. Target Audience
Remote workers, professionals with offers abroad, and families planning an international or cross-city move in the next year.

## 5. Brand and Visual Direction
A calm, editorial advisory site: Instrument Serif headlines with italic emphasis, hairline navy rules, a subtle grid-paper hero, tabular city data, square cards without shadows, and restrained cobalt highlights. This repository ships a bespoke `src/styles/site.css` with no shared template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with editorial hero, coverage strip, destinations preview, method, services preview, insights teaser, and CTA |
| `pages/destinations.html` | City comparison tool, four destination cards, and data notes |
| `pages/services.html` | Four advisory service rows, engagement steps, and who we help |
| `pages/insights.html` | Insights index with three notes |
| `pages/insights/<slug>.html` | Three insight articles with related links |
| `pages/plan.html` | Relocation plan builder with live summary and saved confirmation |

## 7. Key Interactions
- Destination comparison tool with two city selects, live data table, and automatic rent verdict.
- Four destination cards linking to a preselected relocation plan.
- Relocation plan builder with destination, household, budget slider, timing, priority checkboxes, live summary, validation, and localStorage persistence.
- Four service ledger rows with scope, deliverables, timeline, and starting fee.
- Three insight articles with pull quotes and related links.
- Six Three.js relocation still-life renders used across hero, services, plan, and insights.

## 8. Technical Constraints
- Static HTML, bespoke CSS, and classic deferred JavaScript.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.
- Local state is stored in localStorage with a site-specific key prefix.

## 9. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, keyboard-operable controls, live status regions, and zero automated axe violations.
- Bespoke Three.js scene renders are screenshotted through headless Chromium and optimized to 720px PNG assets.

## 10. Implementation Status
All routes, interaction models, Three.js visuals, automated tests, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-northbound-relocation/VERIFICATION.md`.

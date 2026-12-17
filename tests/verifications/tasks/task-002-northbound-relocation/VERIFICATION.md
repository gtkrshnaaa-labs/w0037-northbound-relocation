# VERIFICATION - Northbound Relocation complete site from PRD

- Status: **VERIFIED**
- Package score: **100/100**
- Revision: 3
- Generated: 2026-12-17T12:10:31.724875Z
- Project: Northbound Relocation
- Target: http://127.0.0.1:4346/
- Git commit: `c17726ebbba7cba337e5728e928bfcd50246f6fa`
- Audit scope: task `task-002`
- Browser: chromium at 1440x900 and 390x844
- Vision review: automated capture plus AI contact-sheet inspection

## Executive Result

Every required route and interactive state defined in `docs/prd.md` renders correctly and reached 100/100 in visual evidence. The package includes 11 reviewed screenshots, a passing automated suite, and zero accessibility violations.

## Scope

Complete Relocation advisory with city data comparison, services, insights, and a relocation plan builder site for Northbound Relocation, covering all PRD routes, bespoke interactive states, responsive layouts, and Three.js rendered visual assets.

## Coverage

| Metric | Value |
| :--- | ---: |
| Routes | 6 |
| Required states | 11 |
| Screenshots | 11 |
| Blocked states | 0 |
| Findings | 0 |
| Minimum score | 100/100 |
| Design system | bespoke `src/styles/site.css` |

## Audit Goals

| Goal | Priority | Requirement |
| :--- | :--- | :--- |
| prd-routes | must | Every route and feature described in docs/prd.md renders and works. |
| visual-proof | must | Every required page and interactive state has a reviewed screenshot at 100/100. |
| a11y-and-responsive | must | Automated axe checks pass with zero violations and layouts avoid overflow. |
| bespoke-design | must | The site ships an original layout and visual system rather than a shared template. |

## Work Performed

| # | Page | Feature | Interaction | Expected | Goal | Intent | Score | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | home | Load home page | Home shows grid-paper hero with route card, coverage strip, four city cards, four-step method, services preview, insight cards, and CTA. | PASS | PASS | 100/100 | [home-desktop](#home-desktop) |
| 2 | `/` | home | Load home page on mobile viewport | Home stacks cleanly at 390px without horizontal overflow. | PASS | PASS | 100/100 | [home-mobile](#home-mobile) |
| 3 | `/pages/destinations.html` | destinations | Load destinations page | Destinations page shows comparison selects, data table, verdict, notes, and four destination rows. | PASS | PASS | 100/100 | [destinations-desktop](#destinations-desktop) |
| 4 | `/pages/destinations.html` | city comparison | Set City A to Copenhagen and City B to Porto | Table columns, rent figures, notes, and rent verdict all update. | PASS | PASS | 100/100 | [destinations-compared](#destinations-compared) |
| 5 | `/pages/plan.html` | plan builder | Load plan builder | Plan builder shows destination, window, household options, budget slider, priorities, contact fields, and navy summary. | PASS | PASS | 100/100 | [plan-desktop](#plan-desktop) |
| 6 | `/pages/plan.html` | plan summary | Choose Rotterdam, family with children, 2200 budget, 6 to 12 months, two priorities | Summary updates city, roadmap, household, budget, window, priorities, and workstreams. | PASS | PASS | 100/100 | [plan-configured](#plan-configured) |
| 7 | `/pages/plan.html` | plan confirmation | Fill name and email, choose housing priority, then send plan brief | Valid submission shows confirmation with reference and first steps, saved locally. | PASS | PASS | 100/100 | [plan-confirmed](#plan-confirmed) |
| 8 | `/pages/services.html` | services | Load services page | Services page lists four scoped services with deliverables, fees, engagement steps, and audience list. | PASS | PASS | 100/100 | [services-desktop](#services-desktop) |
| 9 | `/pages/insights.html` | insights index | Load insights page | Insights page lists three articles with serif titles, categories, and summaries. | PASS | PASS | 100/100 | [insights-desktop](#insights-desktop) |
| 10 | `/pages/insights/choosing-a-neighbourhood-before-you-visit.html` | insight article | Load neighbourhood insight article | Article page renders title, map figure, prose, pull quote, and related comparison card. | PASS | PASS | 100/100 | [article-desktop](#article-desktop) |
| 11 | `/pages/destinations.html` | comparison mobile | Load destinations page on mobile viewport | Comparison controls, table, and destination rows stack at 390px without page overflow. | PASS | PASS | 100/100 | [destinations-mobile](#destinations-mobile) |

## Coverage Ledger

| State | Page | Feature | Required | Status | Score | Goal | Intent | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| home-desktop | `/` | home | yes | passed | 100/100 | PASS | PASS | [home-desktop](screenshots/run-003/01-home-desktop.jpg) |
| home-mobile | `/` | home | yes | passed | 100/100 | PASS | PASS | [home-mobile](screenshots/run-003/02-home-mobile.jpg) |
| destinations-desktop | `/pages/destinations.html` | destinations | yes | passed | 100/100 | PASS | PASS | [destinations-desktop](screenshots/run-003/03-destinations-desktop.jpg) |
| destinations-compared | `/pages/destinations.html` | city comparison | yes | passed | 100/100 | PASS | PASS | [destinations-compared](screenshots/run-003/04-destinations-compared.jpg) |
| plan-desktop | `/pages/plan.html` | plan builder | yes | passed | 100/100 | PASS | PASS | [plan-desktop](screenshots/run-003/05-plan-desktop.jpg) |
| plan-configured | `/pages/plan.html` | plan summary | yes | passed | 100/100 | PASS | PASS | [plan-configured](screenshots/run-003/06-plan-configured.jpg) |
| plan-confirmed | `/pages/plan.html` | plan confirmation | yes | passed | 100/100 | PASS | PASS | [plan-confirmed](screenshots/run-003/07-plan-confirmed.jpg) |
| services-desktop | `/pages/services.html` | services | yes | passed | 100/100 | PASS | PASS | [services-desktop](screenshots/run-003/08-services-desktop.jpg) |
| insights-desktop | `/pages/insights.html` | insights index | yes | passed | 100/100 | PASS | PASS | [insights-desktop](screenshots/run-003/09-insights-desktop.jpg) |
| article-desktop | `/pages/insights/choosing-a-neighbourhood-before-you-visit.html` | insight article | yes | passed | 100/100 | PASS | PASS | [article-desktop](screenshots/run-003/10-article-desktop.jpg) |
| destinations-mobile | `/pages/destinations.html` | comparison mobile | yes | passed | 100/100 | PASS | PASS | [destinations-mobile](screenshots/run-003/11-destinations-mobile.jpg) |

## Screenshot Evidence

### home-desktop

![home-desktop](screenshots/run-003/01-home-desktop.jpg)

- Page: `/`
- Feature: home
- State: desktop
- Interaction: Load home page
- Expected: Home shows grid-paper hero with route card, coverage strip, four city cards, four-step method, services preview, insight cards, and CTA.
- Description: Full desktop home page with serif headline and route brief card.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/01-home-desktop.jpg`
- Revision captured: 3
- Issues: none

### home-mobile

![home-mobile](screenshots/run-003/02-home-mobile.jpg)

- Page: `/`
- Feature: home
- State: mobile
- Interaction: Load home page on mobile viewport
- Expected: Home stacks cleanly at 390px without horizontal overflow.
- Description: Full mobile home capture at 390px width.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/02-home-mobile.jpg`
- Revision captured: 3
- Issues: none

### destinations-desktop

![destinations-desktop](screenshots/run-003/03-destinations-desktop.jpg)

- Page: `/pages/destinations.html`
- Feature: destinations
- State: desktop
- Interaction: Load destinations page
- Expected: Destinations page shows comparison selects, data table, verdict, notes, and four destination rows.
- Description: Full destinations page with Lisbon and Copenhagen comparison.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/03-destinations-desktop.jpg`
- Revision captured: 3
- Issues: none

### destinations-compared

![destinations-compared](screenshots/run-003/04-destinations-compared.jpg)

- Page: `/pages/destinations.html`
- Feature: city comparison
- State: copenhagen vs porto
- Interaction: Set City A to Copenhagen and City B to Porto
- Expected: Table columns, rent figures, notes, and rent verdict all update.
- Description: Destinations page comparing Copenhagen and Porto with 55% cheaper verdict.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/04-destinations-compared.jpg`
- Revision captured: 3
- Issues: none

### plan-desktop

![plan-desktop](screenshots/run-003/05-plan-desktop.jpg)

- Page: `/pages/plan.html`
- Feature: plan builder
- State: desktop
- Interaction: Load plan builder
- Expected: Plan builder shows destination, window, household options, budget slider, priorities, contact fields, and navy summary.
- Description: Full plan builder page with default Lisbon draft plan.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/05-plan-desktop.jpg`
- Revision captured: 3
- Issues: none

### plan-configured

![plan-configured](screenshots/run-003/06-plan-configured.jpg)

- Page: `/pages/plan.html`
- Feature: plan summary
- State: plan configured
- Interaction: Choose Rotterdam, family with children, 2200 budget, 6 to 12 months, two priorities
- Expected: Summary updates city, roadmap, household, budget, window, priorities, and workstreams.
- Description: Plan builder configured for a family moving to Rotterdam.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/06-plan-configured.jpg`
- Revision captured: 3
- Issues: none

### plan-confirmed

![plan-confirmed](screenshots/run-003/07-plan-confirmed.jpg)

- Page: `/pages/plan.html`
- Feature: plan confirmation
- State: plan brief sent
- Interaction: Fill name and email, choose housing priority, then send plan brief
- Expected: Valid submission shows confirmation with reference and first steps, saved locally.
- Description: Plan page after submission with confirmation panel below the builder.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/07-plan-confirmed.jpg`
- Revision captured: 3
- Issues: none

### services-desktop

![services-desktop](screenshots/run-003/08-services-desktop.jpg)

- Page: `/pages/services.html`
- Feature: services
- State: desktop
- Interaction: Load services page
- Expected: Services page lists four scoped services with deliverables, fees, engagement steps, and audience list.
- Description: Full services page with service ledger and light engagement method.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/08-services-desktop.jpg`
- Revision captured: 3
- Issues: none

### insights-desktop

![insights-desktop](screenshots/run-003/09-insights-desktop.jpg)

- Page: `/pages/insights.html`
- Feature: insights index
- State: desktop
- Interaction: Load insights page
- Expected: Insights page lists three articles with serif titles, categories, and summaries.
- Description: Full insights index with three article rows.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/09-insights-desktop.jpg`
- Revision captured: 3
- Issues: none

### article-desktop

![article-desktop](screenshots/run-003/10-article-desktop.jpg)

- Page: `/pages/insights/choosing-a-neighbourhood-before-you-visit.html`
- Feature: insight article
- State: desktop
- Interaction: Load neighbourhood insight article
- Expected: Article page renders title, map figure, prose, pull quote, and related comparison card.
- Description: Full insight article page with folded map render and related card.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/10-article-desktop.jpg`
- Revision captured: 3
- Issues: none

### destinations-mobile

![destinations-mobile](screenshots/run-003/11-destinations-mobile.jpg)

- Page: `/pages/destinations.html`
- Feature: comparison mobile
- State: mobile
- Interaction: Load destinations page on mobile viewport
- Expected: Comparison controls, table, and destination rows stack at 390px without page overflow.
- Description: Full mobile destinations capture at 390px width.
- Goal achieved: YES
- Matches intent: YES
- Score: 100/100
- Review verdict: pass
- Screenshot path: `screenshots/run-003/11-destinations-mobile.jpg`
- Revision captured: 3
- Issues: none


## Findings and Fixes

- Revision 1 passed the initial implementation audit at 100/100.
- Revision 2 audited the shipped visual system against real-world sector expectations, removed cartoon-like motifs, and rebuilt typography, palette, component geometry, and photo-ready framing for credible production use.
- The audit findings and revised art direction are documented in `docs/design-audit.md`.
- Revision 3 aligns the header, footer, full-bleed bands, and all section content containers to one shared horizontal content grid at desktop and mobile widths, verified across home and inner pages at 1440px and 390px.
- Automated Playwright and axe checks pass with zero violations; all revision 3 screenshots were reviewed at 100/100.

## Blocked and Untested Items

- None.

## Console Errors and Network Failures

- Console errors: 0
- Page errors: 0
- Failed local asset requests: 0
- Blocked popups: 0

## Existing Evidence Audit

- Revision 1 was verified at 100/100 under `screenshots/run-001` and is preserved.
- Revision 2 was verified at 100/100 under `screenshots/run-002` and is preserved.
- Revision 3 seals fresh evidence under `screenshots/run-003` at 100/100.

## Revision History

| Revision | Status | Score | Run | Screenshots | Generated |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | verified | 100/100 | run-001 | 11 | 2026-12-17T07:41:55.967941Z |
| 2 | verified | 100/100 | run-002 | 11 | 2026-12-17T11:42:47.426752Z |
| 3 | verified | 100/100 | run-003 | 11 | 2026-12-17T12:10:31.724875Z |

## Verification Seal

- Manifest: `manifest.json`
- PDF: `VERIFICATION.pdf`
- Seal: computed over scope, run, revision, status, package score, and screenshot hashes
- Screenshot hashes: 11 files hashed in the manifest.

## Artifacts and Reproduce Commands

```bash
npm run render:visuals
npx playwright test --config tests/playwright.config.js
node <skill-dir>/scripts/render-verification-pdf.mjs tests/verifications/tasks/task-002-northbound-relocation/VERIFICATION.md
node <skill-dir>/scripts/audit-verification-packages.mjs .
```

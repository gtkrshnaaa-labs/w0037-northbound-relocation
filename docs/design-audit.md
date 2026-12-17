# Design Audit and Credibility Refinement: w0037-northbound-relocation

## 1. Scope

This audit reviews the shipped visual system for the Relocation advisory site against real-world sector expectations. The 3D renders are treated as placeholder illustrations that clients will replace with real photography, so every image slot must remain neutral, photo-ready, and independent of decorative frame styling.

## 2. Credibility Findings

- Grid-paper hero, dashed route doodle, repeated italic marquee strip, and sharp offset system felt closer to an infographic than a trusted advisory firm.
- Data cards and comparison tables carried heavy borders and mixed decorative labels that slowed scanning of key facts.
- Some image panels lacked enough neutral framing to accept real city and client photography.

## 3. Revised Art Direction

Refined advisory atlas: navy, warm paper, muted gold, Instrument Serif, Public Sans, clean data cards, hairline tables, 6px controls and soft ambient depth.

## 4. Changes Applied

- Removed grid-paper hero background and italic marquee strip; refined coverage strip into a calm uppercase keyword band.
- Rebuilt city cards, comparison controls, tables, plan blocks, and summary panel with hairline borders, soft shadows, and clearer typographic hierarchy.
- Softened buttons and chips to 6px geometry, lightened method and CTA bands, and standardised neutral image panels for real photography.

## 5. Photo-Ready Image Contract

All hero, card, journal, and detail image containers use restrained neutral gradients, consistent border radii, and `object-fit: contain` presentation. Replacing a Three.js PNG with real photography only requires updating the image file and, where appropriate, switching the object-fit treatment to `cover`.

## 6. Verification

- Playwright functional, accessibility, and responsive suite passes 10/10.
- Evidence package recaptured at revision 2 with fresh screenshots across desktop and mobile states.

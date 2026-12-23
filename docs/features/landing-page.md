---
type: feature-guide
title: Landing page
stale_after: 2027-06-23T00:00:00Z
---

# Landing page

Read before changing `/` or `/de`. The landing page is built like an Episode: a Title slide, then Sections of Slides, rendered by the one Episode container. It is not an Episode: it has no record, no card and no registry entry.

- **Composition:** `src/page-assembly/landing/landing.ts` lists the Sections; `sections/<slug>.ts` lists each Section's Slides. Why it lives there: FE-004 §3.
- **Slides:** `slides/<slide>/`, each with its own `i18n/`. `parts/` holds what several share: `Principle` (the five method pages) and `CaseStudy` (the three cases).
- **Anchors:** `#episodes`, `#services`, `#about` and `#contact` are shared links. Keep them; `landing.test.ts` pins them.
- **Contact** has no section slide, so `#contact` lands on the booking button.
- **Hero:** the Title slide's Scene is the promotion desk. The intro plays once per page load. The scene sits in the Slide's content, not in `presentation.rear`, because the rear layer resets every `transform` under reduced motion and would collapse the drawing.
- **Case evidence** is in Speaker notes, first-person and unaudited, as each case's `evidence` note says.

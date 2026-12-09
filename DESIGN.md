# Design language

## Idea

The site is about one claim: intelligent systems that turn complex data into reliable decisions. The hero makes it
literal. The portrait condenses out of a labelled embedding space (retrieval, agents, GraphRAG…) and dissolves
back into it as you scroll away. Everything else stays quiet so the work can speak.

## Rules

- **Type.** Instrument Sans for everything you read; Geist Mono only for data: dates, venues, metrics, code-like
  labels. Display sizes tracked tight (-0.035 to -0.05em) with leading under 1; body at 17px, 1.6, max ~70ch.
- **Colour.** Warm graphite (`#0B0C0E`) and paper (`#F2F0EB`). One accent, vermilion (`#FF5B2E` dark /
  `#D8401A` light), used for state and emphasis only, never decoration. Text never sits on the accent at small
  sizes except in buttons.
- **Surfaces.** Flat grounds, one surface step, soft offset shadows. Glass only on floating chrome (nav, command
  menu) where content scrolls underneath.
- **Motion.** One authored moment (the portrait). Everything else is a spring with no overshoot, or a short
  exponential ease-out from an already-visible state. Libraries.dev effects follow their placement rules: orbs
  and beams only while something is actually working (the architecture demo, a sending form); gooey only where
  shapes genuinely split and merge (the profile menu).
- **No** gradient text, eyebrow labels above headings, icon-card grids, emoji as icons, or numbered sections.
- **Browser surfaces** are themed: selection, focus rings, scrollbars, caret.
- **Reduced motion** turns the intro off, freezes the field and globe drift, and stops loops; nothing is lost.

## Tokens

See the top of `src/styles/global.css`.

# ADR-0001: Astro with thin adapters over ceefax-ui, no UI dependencies

## Context

The site exists partly to dogfood [`@peamlo/ceefax-ui`](https://github.com/peamlo/ceefax-ui), a CSS-first design system with no JS component runtime. ceefax-ui is consumed as plain `class="…"`, so nothing forces a component layer — but sprinkling `cf-*` classes and `data-*` attributes across every page makes the contract easy to break (state classes, wrong elements, typos in variant names) and hard to change in one place.

## Decision

The site is built with **Astro** (minimal template) and **ceefax-ui is the only UI dependency** — no Tailwind, React, or Astro UI integrations. Every ceefax-ui class is rendered by a **thin adapter** in `src/components/cf/`: one adapter per semantic class, whose only job is to translate props into `class`, `data-*` and native/ARIA attributes. **Molecules** in `src/components/molecules/` compose adapters and never write `cf-*` themselves. The stylesheet is imported once, in the base layout.

## Considered Options

- **Write `cf-*` directly in pages** — rejected: the contract ends up enforced in N places instead of one.
- **Thicker adapters with their own styles or logic** — rejected: they would grow a second design system on top of ceefax-ui. A missing look is a ceefax-ui change, not an adapter feature.
- **The Astro `blog` template** — rejected: it ships RSS, a sitemap and its own CSS, none of which are wanted.

## Consequences

- A ceefax-ui contract change (renamed class, new variant) is absorbed in one adapter.
- Adapters are added only when a molecule or page needs them, not for every class ceefax-ui ships.
- Upgrading ceefax-ui is the main source of visual change; check its changelog/ADRs before bumping.

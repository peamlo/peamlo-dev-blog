<!--
peamlo-dev-blog PR template. Keep sections; delete guidance comments and any
block that genuinely does not apply. The goal is a PR that a future agent (or
human) can understand without reading the diff first.
-->

## Summary

<!-- What does this change do, and why? One or two sentences. -->

## Changes

<!-- Bullet the notable changes. -->
-

## Contract impact

<!--
Does this touch how the site consumes ceefax-ui? (See AGENTS.md "The contract" + ADR-0001.)
Tick all that apply, or write "None — content/internal only".
-->
- [ ] New or changed adapter (`src/components/cf/`)
- [ ] New or changed molecule (`src/components/molecules/`)
- [ ] `@peamlo/ceefax-ui` version bump
- [ ] None — content/internal only

## Docs updated

<!-- The repo is self-documenting; keep it that way. Tick what you touched. -->
- [ ] ADR added/updated (`docs/adr/`)
- [ ] Glossary updated (`CONTEXT.md`)
- [ ] `AGENTS.md` / `README.md` updated
- [ ] No docs needed (explain why): 

## Testing

<!-- How you verified this. -->
- [ ] `npm run build` passes
- [ ] Affected pages checked in `npm run dev` / `npm run preview`
- [ ] Keyboard/focus behaviour verified (focus inversion, `▸` caret on the current page)
- [ ] Checked with `data-theme="accessible"` where colours changed

## Screenshots

<!-- Before/after screenshots of affected pages. -->

## Related issues

<!-- e.g. Closes #123 -->

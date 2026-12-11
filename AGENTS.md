# AGENTS.md

Working guide for coding agents in `peamlo-dev-blog` — a minimal **Astro** blog/portfolio styled entirely by [`@peamlo/ceefax-ui`](https://github.com/peamlo/ceefax-ui), a CSS-first teletext design system. **No UI dependencies** beyond that: no Tailwind, no React, no Astro UI integrations.

Read this, then `CONTEXT.md` (the glossary) and any relevant `docs/adr/` before making changes.

## The contract — do not drift

This repo inherits ceefax-ui's contract: **one semantic class on the correct native element. State comes from native/ARIA attributes. `data-*` is only for presentational variants.** See the [ceefax-ui README](https://github.com/peamlo/ceefax-ui#the-contract-do-not-drift-from-this).

- **Adapters** (`src/components/cf/`) are the only files that write `cf-*` classes. Each one only translates props into `class` and `data-*` — no logic, no styling of its own (ADR-0001).
- **Molecules** (`src/components/molecules/`) compose adapters and never write `cf-*` directly.
- **Never** invent state classes (`--active`, `is-current`). Use `disabled`, `:focus-visible`, `aria-current`; interactive widgets take the state attributes of their APG pattern.
- Custom CSS reads **semantic aliases** (`--cf-bg`, `--cf-bg-2`, `--cf-link`, …), never `--cf-base-*` or hex values, so it follows the accessible theme.
- The one Web Component, `<cf-loader>`, is imported by its subpath (`@peamlo/ceefax-ui/elements/cf-loader`) in a `<script>` on the page that uses it — never in the global layout. Pictures are `cf-mosaic` text, not an element: draw them as pixel rows in `src/art.ts` and render them with the `Mosaic` adapter, which converts them at build time (`src/mosaic.ts`) and preloads the mosaic font.
- The library sits in cascade layers (`ceefax.*`), so any unlayered CSS here beats it without `!important`. Don't put site CSS in a layer unless `ceefax` is in the order.
- Internal links go through `url()` from `src/url.ts`, so they respect the GitHub Pages `base`.

## Commands

```sh
npm install
npm run dev       # astro dev — http://localhost:4321/peamlo-dev-blog/
npm run build     # astro build → dist/
npm run preview   # serve dist/
npm test          # node --test over src/**/*.test.ts (the mosaic generator)
```

When starting the dev server as an agent, use background mode: `npx astro dev --background` (manage it with `astro dev stop|status|logs`).

Astro docs: https://docs.astro.build — check them before touching routing, content collections or styling; the content-collection syntax changes between Astro versions.

## Where things are documented

- `README.md` — what the site is and how to run it.
- `CONTEXT.md` — the glossary / ubiquitous language. Use its terms; don't drift to synonyms it marks `_Avoid_`.
- `docs/adr/` — Architecture Decision Records (why, not how). Flag output that contradicts an ADR.
- `docs/agents/` — how agents consume the issue tracker, triage labels, and domain docs (see below).
- `docs/reviews/` — dated, point-in-time reviews (create it with the first review). Snapshots, not living docs: the GitHub issues they spawn are canonical.

## Commit messages — Conventional Commits

Commit messages **must** follow [Conventional Commits](https://www.conventionalcommits.org/).
This is enforced automatically by commitlint on the git `commit-msg` hook
(`.husky/commit-msg`, config in `commitlint.config.js`), so a non-conforming
message will be rejected before the commit is created.

### Format

```
type(optional-scope): description

[optional body]

[optional footer(s)]
```

### Types

| Type | Use for |
|------|---------|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `style` | Formatting/whitespace, no code-behaviour change |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf` | Performance improvement |
| `test` | Adding or fixing tests |
| `build` | Build system or dependencies |
| `ci` | CI configuration |
| `chore` | Maintenance that doesn't fit above |
| `revert` | Reverts a previous commit |

### Rules

- Type is lowercase; subject is not empty and has **no trailing period**.
- Write the description in the **imperative mood** ("add", not "added"/"adds").
- Keep the subject line short (≤ ~72 chars); put detail in the body after a blank line.
- Breaking changes: append `!` after the type/scope (`feat!: …`) **or** add a
  `BREAKING CHANGE:` footer.

### Scopes

Scopes are optional and unrestricted. Suggested scopes for this project:
`posts`, `adapters`, `molecules`, `layout`, `pages`, `deploy`.

### Examples

```
feat(posts): add post about teletext fastext keys
feat(adapters): add Grid adapter for the project list
fix(layout): keep the framed page body keyboard-scrollable
docs: document the adapter rule in AGENTS.md
```

## PRs

Every PR uses `.github/PULL_REQUEST_TEMPLATE.md`. Keep the repo self-documenting: if a change touches the contract (adapters, molecules, the ceefax-ui version), record it (ADR + `CONTEXT.md`), and tick the template's "Docs updated" checklist.

PRs merge into `main` via **squash only** (merge-commit and rebase are disabled). The squash commit title is the **PR title**, so the **PR title must be a Conventional Commit** — it becomes the commit on `main`. It's validated in CI by `.github/workflows/pr-title-lint.yml`, which runs the same `commitlint.config.js` as the local hook. See `docs/adr/0002-squash-only-conventional-pr-titles.md`.

Every action in `.github/workflows/` is pinned to a full commit SHA with a `# vX.Y.Z` comment; the `security` job (zizmor) fails otherwise.

## Agent skills

Engineering skills from [mattpocock/skills](https://github.com/mattpocock/skills) are installed under `.agents/skills/` (editable; tracked in `skills-lock.json`). `.claude/skills` is a committed relative symlink to `.agents/skills` so Claude Code discovers them as `/slash` commands — `.agents/skills` stays the source of truth, don't de-duplicate the two dirs. See `docs/adr/0003-claude-skills-symlink-to-agents-skills.md`.

### Issue tracker

Work is tracked as **GitHub issues** on `peamlo/peamlo-dev-blog` via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical triage roles (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), label string = role name. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

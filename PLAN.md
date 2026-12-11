# Portfolio/blog with Astro + ceefax-ui

> Ready to paste as a GitHub issue (the title is the first line; the rest is the body).

## Goal

Create a new repository with an Astro blog/portfolio that uses `@peamlo/ceefax-ui` (a CSS-first library with almost no JS) through Astro adapters, with no extra dependencies.

## Upstream status (checked 2026-10-26 against `peamlo/ceefax-ui@a0f21f9`)

- **npm is stale.** The only published version is `0.1.0` (2026-10-20). It predates: the self-hosted `.woff2` fonts (#37 — 0.1.0 ships none), the `sideEffects` fix for `./elements` (#39 — a bundler like Vite can tree-shake the custom-element imports away), the real accessible theme (#34 — 0.1.0 only has a stub), and pixel art following the theme (#41). The repo is at `0.2.0` (#67), unpublished.
- **Layout primitives now exist:** `cf-stack`, `cf-cluster`, `cf-grid` (`data-cols`), `cf-center` (`data-max`), `cf-sidebar` (`__main`/`__side`, `data-side`), all with `data-gap="0–8"` / `data-align`.
- **The page shell has slots:** `cf-page` > `cf-page__header` / `cf-page__body` / `cf-page__footer`; `data-frame` makes it a 4:3 screen (only the body scrolls, so it needs `tabindex="0"`).
- **Elements have granular subpaths:** `…/elements/cf-loader` (`cf-canvas` was removed in 0.6.0; pictures are `cf-mosaic` text).
- **New token `--cf-bg-2`** (deep teletext blue secondary background, #61) — use it in any custom CSS instead of a hex.
- **CI is hardened** (#56): every action pinned to a full commit SHA with a `# vX.Y.Z` comment, `persist-credentials: false`, top-level `permissions: contents: read`, Node 24; a required `security` job (zizmor + dependency review); Dependabot with Conventional-Commit prefixes.
- **`cf-card` takes six variants** (`red`/`green`/`yellow`/`blue`/`cyan`/`magenta`).

## Upgrade to 0.7.0 (2026-12-11)

Bumped `@peamlo/ceefax-ui` from `^0.2.0` to `^0.7.0`. Breaking changes and what they meant here:
- **Fastext keys are coloured text by default** (0.5.0, #123): the filled look is now `data-band`. The `Fastext` adapter takes `band` (and `variant` names the ink on a band); the footer keys use `band` to keep the filled look.
- **`<cf-canvas>` removed** (0.6.0): unused here; docs now point at `cf-loader` / `cf-mosaic`.
- **Type scale on an 8px grid, wider `--cf-content-max`, `--cf-font-body` removed** (0.5.0): no token used directly; pages reflow wider.
- **Screen frame on a 40/60/80-cell grid** (0.5.0): `data-frame` isn't used.
- **Font files renamed into unicode-range subsets** (0.7.0): fonts come through the CSS, nothing to change.
- **Cascade layers** (0.7.0, ADR-0026): the site's unlayered CSS (body reset, list reset, prose links) now always wins over the library.

## Steps

### 0. Repo conventions (copy from ceefax-ui)
- [x] **Agentic context and docs**, same layout as ceefax-ui, rewritten for this repo:
  - `AGENTS.md` — working guide: what the repo is, the contract it inherits from ceefax-ui (adapters only translate props), commands, where things are documented, commit/PR rules, agent skills.
  - `CLAUDE.md` — one line pointing at `AGENTS.md`.
  - `CONTEXT.md` — glossary (adapter, molecule, post, page…), with `_Avoid_` synonyms. Can start small; `/domain-modeling` grows it.
  - `docs/adr/` with `README.md` index. First ADRs: Astro + thin adapters over ceefax-ui (no UI deps); squash-only with Conventional-Commit PR titles; `.claude/skills` symlink to `.agents/skills`.
  - `docs/agents/` — `issue-tracker.md` (GitHub issues on `peamlo/peamlo-dev-blog` via `gh`), `triage-labels.md`, `domain.md` (single-context).
  - `docs/reviews/README.md` — dated snapshot reviews (add only when there's a first review).
  - `.github/PULL_REQUEST_TEMPLATE.md` — adapted: contract impact = adapter/molecule props; testing = `npm run build`, pages render, a11y/keyboard checked.
- [x] **Skills**: same 22 skills from `mattpocock/skills`, installed under `.agents/skills/` and tracked in `skills-lock.json` (copy the lockfile from ceefax-ui and reinstall, or copy the folder). `.claude/skills` is a committed relative symlink → `../.agents/skills`.
- [x] **Conventional commits**: `husky` + `@commitlint/cli` + `@commitlint/config-conventional` as devDependencies, `"prepare": "husky"`, `commitlint.config.js` (extends `config-conventional`), `.husky/commit-msg` = `npx --no -- commitlint --edit "$1"`.
- [x] `.github/workflows/pr-title-lint.yml` — copy the current (SHA-pinned) workflow as-is. Set the repo to squash-only with `squash_merge_commit_title=PR_TITLE`. _(done 2026-12-11)_
- [x] `.github/dependabot.yml` — same file (monthly, 7-day cooldown, `build(deps)` / `ci(deps)` prefixes so Dependabot titles pass `lint-title`); drop the `storybook` group.
- [x] `.github/workflows/ci.yml` with the `security` job + `.github/zizmor.yml` (hash-pin every action). Make `lint-title` and `security` required checks in a `main protection` ruleset, and record it in the squash-only ADR. _(done 2026-12-11: `main protection` requires `lint-title`, `build`, `security`; Dependabot alerts and security updates on, which dependency review needs)_
- [x] `.claude/launch.json` with an `astro dev` configuration (port 4321).

### 1. Minimal project
- [x] `npm create astro@latest portfolio -- --template minimal --typescript strict`
- [x] Use `minimal`, not `blog` (the blog template ships RSS, a sitemap and its own CSS, none of which are needed).

### 2. Dependencies
- [x] **Blocker:** publish `@peamlo/ceefax-ui@0.2.0` from the ceefax-ui repo first (see "Upstream status"), then `npm i @peamlo/ceefax-ui@^0.2.0`. Don't build on `0.1.0`: no fonts, broken element imports.
- [x] Don't add Tailwind, React or any UI integrations.

### 3. Base layout (`src/layouts/Base.astro`)
- [x] Import the CSS once:

```astro
---
import "@peamlo/ceefax-ui";
---
<html lang="en"><body><slot /></body></html>
```

### 4. Folder structure
```
src/components/cf/         ← 1:1 adapters (Button, Link, Card, Fastext, Page, layout primitives)
src/components/molecules/  ← PostCard, SiteNav, ProjectList…
src/layouts/
src/content/posts/         ← Markdown entries
src/pages/
```

### 5. Thin adapters
- [x] Each adapter only translates props into `class` and `data-*`.
- [x] Respect the library's contract: one semantic class on the correct native element; state via native/ARIA attributes (`disabled`, `aria-current`), never `--active`-style classes; `data-*` only for visual variants.
- [x] Molecules are composed from the adapters and don't use `cf-*` directly.

Example, `cf/Button.astro`:

```astro
---
const { variant, size, href, ...rest } = Astro.props;
const Tag = href ? "a" : "button";
---
<Tag class="cf-btn" data-variant={variant} data-size={size} href={href} {...rest}><slot /></Tag>
```

Adapters to create:
- [x] `Button` (`cf-btn`)
- [x] `Link` (`cf-link`, with `aria-current` for the current page)
- [x] `Card` (`cf-card`)
- [x] `Fastext` (`cf-fastext` / `cf-fastext__key`)
- [x] `Page` (`cf-page` + `data-frame`, with named slots `header`/`footer` → `cf-page__header`/`cf-page__footer` and the default slot → `cf-page__body`; give the body `tabindex="0"` when framed)
- [x] Layout primitives, only as the molecules need them: `Stack`, `Cluster`, `Grid`, `Center`, `Sidebar` (props → `data-gap`/`data-align`/`data-cols`/`data-max`/`data-side`). Molecules can't use `cf-*` directly, so layout goes through these.

### 6. Web Components (optional)
- [ ] Import `@peamlo/ceefax-ui/elements/cf-loader` only in the pages or components that use them, inside a `<script>`, not in the global layout.

### 7. Blog content
- [x] Define the collection in `src/content.config.ts` with the `glob` loader over `src/content/posts/*.md`. The syntax changes between Astro versions: copy it from the current documentation.
- [ ] Add MDX only if it's needed.

### 8. Accessible theme (optional)
- [ ] `<html data-theme="accessible">` enables the AAA-contrast palette, with no JS or markup changes.

### 9. Deployment
- [x] GitHub Pages: `.github/workflows/pages.yml` uses the same SHA-pinned first-party actions as ceefax-ui (checkout → setup-node → build → upload-pages-artifact → deploy-pages) instead of `withastro/action`, which only wraps those steps. `base: "/peamlo-dev-blog"` in `astro.config.mjs`; internal links go through `src/url.ts`.

## Simple content-based apps

- Start as routes inside the same repo (`src/pages/apps/…`), sharing collections and adapters.
- Extract to a separate repo or monorepo only if one of the apps grows enough to justify it.

## Definition of done

- [x] The home page and one blog post render with ceefax-ui styles.
- [x] At least 3 adapters and 1 molecule working.
- [x] No additional UI dependencies in `package.json` (husky/commitlint dev deps are fine).
- [x] `AGENTS.md`, `CLAUDE.md`, `CONTEXT.md`, `docs/adr/`, `docs/agents/`, PR template, skills + symlink in place.
- [ ] A non-conventional commit message is rejected locally; PR title lint runs in CI.
- [x] Deployed to GitHub Pages: https://peamlo.github.io/peamlo-dev-blog/

# peamlo-dev-blog

Pedro Amengual's blog and portfolio. A minimal [Astro](https://astro.build) site styled entirely by [`@peamlo/ceefax-ui`](https://github.com/peamlo/ceefax-ui), a CSS-first teletext design system. No other UI dependencies, no client-side JavaScript.

## Run

```sh
npm install
npm run dev       # http://localhost:4321/peamlo-dev-blog/
npm run build     # static site in dist/
```

## Write a post

Add a Markdown file to `src/content/posts/`:

```md
---
title: My post
description: One line for the post card.
date: 2026-10-27
draft: false   # optional; true hides it
---
```

The file name is the URL: `src/content/posts/my-post.md` → `/posts/my-post/`.

## Structure

```
src/components/cf/         adapters: one ceefax-ui class each, props → class/data-*/ARIA
src/components/molecules/  site components built from adapters (PostCard, SiteNav)
src/posts.ts               published posts, newest first, with their teletext page numbers
src/art.ts, src/mosaic.ts  pixel art, and the build-time converter to mosaic characters
src/layouts/Base.astro     imports ceefax-ui once, renders the page shell
src/content/posts/         Markdown posts
src/pages/                 routes
```

Conventions for contributors and agents live in [`AGENTS.md`](AGENTS.md); decisions in [`docs/adr/`](docs/adr/).

## Deploy

Pushing to `main` builds and publishes to GitHub Pages (`.github/workflows/pages.yml`).

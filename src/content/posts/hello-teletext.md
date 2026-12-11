---
title: Hello, teletext
description: Why this blog looks like a 1980s Ceefax page, and what it's built with.
date: 2026-10-27
---

This site is an [Astro](https://astro.build) blog styled entirely by
[ceefax-ui](https://github.com/peamlo/ceefax-ui), a CSS-first design system that
borrows its look from Ceefax and teletext.

## How it's built

- One stylesheet, imported once in the base layout.
- Thin Astro adapters that only turn props into `class` and `data-*` attributes.
- No Tailwind, no React, no client-side JavaScript.

Press the coloured keys at the bottom of the page to move around, just like the remote.

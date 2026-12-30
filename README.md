# a-magdy.github.io

Ahmed Magdy's personal site, live at https://a-magdy.github.io. Static [Astro](https://astro.build) site, deployed to GitHub Pages.

Principles: works with JS off, loads fast, no tracking, readable on phone and desktop.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
npm run preview  # serves dist/
```

## Where things live

| What | Where |
| --- | --- |
| Intro, Now, Projects, Teaching, Contact | `src/data/site.ts` |
| Writing (Markdown posts) | `src/content/posts/*.md` |
| Page layout and styles | `src/layouts/Base.astro` |
| Home page | `src/pages/index.astro` |
| Internal link helper (base path) | `src/lib/url.ts` |

## Writing a post

Add `src/content/posts/<slug>.md`:

```md
---
title: "Post title"
description: "One line for the list and meta tags."
date: 2026-12-01
draft: false
---
```

Posts with `draft: true` are hidden everywhere (no listing, no page). If every post is a draft, the Writing section is hidden.

See [docs/deployment.md](docs/deployment.md) for hosting.

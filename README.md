# RootSLK · Portfolio & Engineering Notes

**Tharanga Kumara · Technical Team Lead · Solution Architect**

Rooted in Sri Lanka. Built for the world.

This is the source for a static personal portfolio and technical writing site. The design combines a light nature-inspired green, blue and subtle purple palette, an original SVG systems-landscape illustration, technology icons, and accessible content-first layouts.

## Stack

- Astro 6 and TypeScript
- Tailwind CSS 4 (PostCSS integration), CSS custom properties, accessible progressive enhancement
- Astro content collections for Markdown articles
- RSS, canonical metadata, Open Graph, sitemap and custom 404
- GitHub Actions / GitHub Pages (root user site)

## Local development

Use Node.js 24 (or another supported runtime of at least 22.12).

```sh
npm ci
npm run dev
```

Preview at the address printed by Astro. Before publishing:

```sh
npm run validate
npm run preview
```

The validation script runs Astro diagnostics, a static build and Node tests for site routes, SEO, local links and assets. No global package installations are required.

## Content structure

| Path | Purpose |
| --- | --- |
| `src/data/site.ts` | Public biography, projects, verified toolkit, article roadmap |
| `src/pages/` | Landing, about, architecture, résumé summary, article index and routes |
| `src/content/blog/` | Published Markdown articles only |
| `src/content.config.ts` | Validated Markdown schema |
| `src/styles/global.css` | Light/dark responsive design system |
| `public/assets/tech/` | Owner-approved technology marks and source credits |

The career overview deliberately avoids unverified employment dates and qualifications. It does not include a private CV. Architecture diagrams are explicitly illustrative and do not depict private employer infrastructure.

### Publish a technical note

Draft outside the public repository. Only reviewed material should be added to Git. A Markdown file in `src/content/blog/` uses:

```yaml
---
title: "A useful engineering note"
description: "A brief description of the article."
date: 2026-12-24
category: "Software architecture"
tags: ["architecture"]
draft: false
---
```

Articles default to `draft: true` if not specified. The index, detail routes and RSS filter drafts out, but **never commit unpublished/private drafts to a public repository**. A draft flag only controls generated pages, not repository visibility. Local draft filenames ending `.draft.md` are ignored. The first article topics are shown as planned, not published.

## GitHub Pages deployment

The intended user-site repository is `rootslk/rootslk.github.io`. Configure it with **Settings → Pages → Source → GitHub Actions**, then push `main`. The workflow tests pull requests but only deploys from `main`. It builds `dist/` and uploads it through the official Pages actions with least privilege.

The site is configured for `https://rootslk.github.io`, a root base path. If an owned custom domain is later configured, update the site's canonical URL and `public/robots.txt`, verify domain ownership/DNS, and enable HTTPS. No custom domain purchase or DNS modification is assumed.

## Design reference and asset attribution

The selected free template benchmark is [Astrofy](https://github.com/manuelernestog/astrofy) by Manuel Ernesto, MIT-licensed: a static Astro/Tailwind portfolio with blog, CV, project sections and RSS. Its content model inspired this design. This site was authored independently with a bespoke visual system; no Astrofy code, photographs, demo content or branding are copied.

Technology icons come from the owner's approved profile asset set, with original sources described in [icon credits](public/assets/tech/ICON-CREDITS.md). All third-party trademarks remain with their respective owners. The hero illustration, favicon and share graphic are original code-native artwork.

No license is assigned to personal content by default. Please request permission before redistributing any personal material.

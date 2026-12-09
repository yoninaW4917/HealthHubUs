# HealthHubUs

**Better health begins with better questions.**

HealthHubUs makes health information more accessible through artificial intelligence, research, and thoughtful
technology. This repository holds the independently hosted website, rebuilt from the original Wix site as a static
Next.js app deployed to GitHub Pages.

## What's on the site

| Route                       | What it is                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------- |
| `/`                         | Tool hub: NeuroRisk and MediQuery with launch buttons, safety notes, short research preview |
| `/assistants/`              | Former assistants page; forwards to `/` (keeping `#neurorisk` / `#mediquery`)               |
| `/blog/`                    | Research & insights library with a featured article, search and topic filters               |
| `/blog/[slug]/`             | Article pages with table of contents, reading progress, sharing, related articles           |
| `/about/`                   | Mission, origin, approach, founder profile, vision                                          |
| `/404.html`                 | Custom not-found page                                                                       |
| `sitemap.xml`, `robots.txt` | Generated at build time                                                                     |

The site is a tool first: the homepage is where people choose and launch an assistant. Supporting content (blog,
About) sits behind the main navigation (Health Assistants · Blog · About).

Both assistants are the **original custom GPTs on ChatGPT**. The site only links to them; there is no embedded chat,
no API key and no backend.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, `output: "export"`), React 19, TypeScript
- Tailwind CSS 4 plus a small set of CSS design tokens (`src/app/globals.css`)
- Markdown content with frontmatter (`gray-matter`, `unified`/`remark`/`rehype`)
- [Lucide](https://lucide.dev) icons, hand-built SVG graphics, CSS-only motion
- Fonts: Space Grotesk (display), Manrope (UI), Newsreader (long-form reading), self-hosted by `next/font`

## Project structure

```
.github/workflows/deploy.yml   Build, verify and deploy to GitHub Pages
public/assets/
  branding/                    Original logo (unmodified), header-size copy, Open Graph image
  founder/                     Founder portrait
scripts/verify-export.mjs      Post-build checks (links, assistants, articles, logo)
src/
  app/                         Routes, layout, sitemap, robots, icons, global styles
  components/
    assistants/                Tool cards, launch buttons, emergency and safety notes
    blog/                      Covers, article tools (TOC, progress, share), explorer
    graphics/                  HeroNetwork, NeuroRisk/MediQuery glyphs, generated cover art
    layout/                    Header and footer
    ui/                        Logo, scroll reveal
  content/blog/                Blog articles (Markdown)
  data/assistants.ts           Assistant names, copy and ChatGPT links
  lib/                         Blog loader, site config, helpers
```

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command             | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Development server                          |
| `npm run build`     | Static production build into `out/`         |
| `npm run verify`    | Check the `out/` export (run after a build) |
| `npm run lint`      | ESLint                                      |
| `npm run typecheck` | TypeScript                                  |
| `npm run format`    | Prettier                                    |

### Testing a production build under a sub-path

GitHub Pages serves this project from `/HealthHubUs/`. To reproduce that locally:

```bash
NEXT_PUBLIC_BASE_PATH=/HealthHubUs npm run build
node scripts/verify-export.mjs /HealthHubUs
mkdir -p /tmp/pages && rm -rf /tmp/pages/HealthHubUs && cp -R out /tmp/pages/HealthHubUs
python3 -m http.server 8080 --directory /tmp/pages   # open http://localhost:8080/HealthHubUs/
```

## Deployment (GitHub Pages)

1. In the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Merge to `main` (or run the workflow manually from the **Actions** tab).

The workflow lints, type-checks, builds with the correct base path, runs `scripts/verify-export.mjs`, and deploys
`out/`. Pull requests run the same checks without deploying.

The base path and public URL come from `actions/configure-pages`, so a custom domain works without code changes.
Outside CI they can be set with `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL`.

## Adding a blog article

Create a Markdown file in `src/content/blog/`:

```md
---
title: "Article Title"
slug: "article-title"
author: "Yonina Wu"
date: "2026-01-15"
description: "One or two sentences shown on cards and in search results."
category: "Health Policy"
coverArt: "network"
featured: false
---

Article body in Markdown. Use `##` for sections; they become the table of contents.
```

- **Required:** `title`, `author`, `date` (YYYY-MM-DD), `description`.
- `slug` defaults to the file name. `category` drives the topic filter.
- Cover: set `cover: "/assets/blog/my-image.jpg"` (file in `public/`) with `coverAlt`, **or** pick a generated
  `coverArt`: `circuit`, `compare`, `timeline`, `signal`, `threshold`, `network`.
- `featured: true` puts the article in the featured slot (newest featured article wins).
- Reading time is calculated automatically. A heading named “References” styles the list below it as citations.

## Updating the AI assistants

Edit `src/data/assistants.ts`. Each entry has the ChatGPT `url`, its `focus`, a one-sentence `description`, a few
`topics`, and the example questions and limitations shown under “Example questions & limits” on the tool card. `scripts/verify-export.mjs` also lists the expected URLs, so update `ASSISTANTS` there too when a link
changes.

## Branding

- `public/assets/branding/healthhubus-logo.png` is the **original logo, byte-for-byte**. The verify script checks its
  SHA-1, so an accidental change fails the build. `healthhubus-logo-120.png` is a proportionally downscaled copy for
  the header. Browser icons in `src/app/icon.png` and `apple-icon.png` are the same artwork padded to a square.
- Colours, type, spacing, radii, shadows and motion timings are CSS variables at the top of `src/app/globals.css`.
  The palette comes from the logo's gradient: cyan/teal for MediQuery, indigo/violet for NeuroRisk, with deep navy
  and warm off-white for the editorial layer.

## Migration notes

Migrated from `healthhubuscom.wixsite.com/healthhubus`:

- **Articles:** all five posts, with their original text, headings, lists, links and references. The only changes are
  markup cleanup (empty citation anchors, bold inside headings, list spacing). The in-body “Author:” line moved to
  frontmatter, and the author is shown in the article header.
- **Assistants:** both ChatGPT links were taken from the original site and checked (HTTP 200).
- **Logo:** downloaded at full resolution (489×510 PNG) from the original site.

Not migrated, or changed on purpose:

- Removed: the Live Chat page, the “Let's Chat” widget, the Log In button and the former UI designer's team profile.
- About copy: the sentences promising “real human support” and someone to “speak to” described live chat, so they
  were dropped. The rest of the mission text is kept.
- Homepage “Coming Soon…” block and the closing quotation were not carried over.
- Wix blog views, likes and comments are not available on a static site.
- The original posts had no images. Cover art is generated and abstract. Categories are new.
- Article URLs are shorter than the Wix URLs. There are no redirects from the old addresses.
- **Founder portrait:** the original About page had no photo. The image used is the 275×262 author avatar from the
  original blog. Replace `public/assets/founder/yonina-wu.png` with a higher-resolution photo when available.
- **LinkedIn:** the founder profile is `https://www.linkedin.com/in/yoninaw`, set once as `FOUNDER_LINKEDIN` in
  `src/lib/site.ts`. Every LinkedIn link (About, footer, structured data) reads from it, and
  `scripts/verify-export.mjs` fails the build if any other founder profile URL appears in the export.

## Medical disclaimer

HealthHubUs and its assistants provide general information for educational purposes only. They are not a substitute
for professional medical advice, diagnosis, or treatment.

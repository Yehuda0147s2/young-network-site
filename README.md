# Young Network Site

Fast, mobile-first static blog/media site for **Young Network** (Music, Techno, Life Tips), built with **Astro + Markdown/MDX**.

## Features
- Dark-mode-first design
- Category routes: `/music/`, `/techno/`, `/life-tips/`
- YouTube embeds via lazy facade component (`src/components/YouTubeEmbed.astro`)
- `/videos/` page + subscribe links
- Google Discover/SEO: `max-image-preview:large`, canonical/OG/Twitter, Article/VideoObject JSON-LD
- XML sitemap (`/sitemap-index.xml` and `/sitemap.xml`), `robots.txt`, RSS (`/rss.xml`)
- Trust pages: `/about/`, `/contact/`

## 1) Install
```bash
npm install
```

## 2) Run locally
```bash
npm run dev
```
Open the local URL shown by Astro (usually http://localhost:4321).

## 3) Build
```bash
npm run build
npm run preview
```

## Configure before deploy (important)
Replace placeholders with your real domain/channel:
- `astro.config.mjs` -> `site: 'https://YOUR-DOMAIN.com'`
- `src/consts.ts` -> `SITE.url`, `SITE.youtubeChannelUrl`, social links
- `public/robots.txt` -> Sitemap URL domain
- `src/pages/contact.astro` -> real contact email

## Add a new post
Create a Markdown/MDX file in `src/content/posts/`.

Required frontmatter:
```md
---
title: "Post title"
description: "Meta description"
publishDate: 2026-12-23
updatedDate: 2026-12-23
author: "Young Network"
category: "music" # music | techno | life-tips
tags: ["tag"]
heroImage: "https://.../image.jpg" # or /images/your-image.jpg (min 1200px wide, 16:9 recommended)
heroImageAlt: "Describe the image"
heroImageWidth: 1600
heroImageHeight: 900
videoId: "YOUTUBE_ID" # optional
featured: false
draft: false
---
```

## Deploy
### Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`

### Vercel
- Framework preset: Astro
- Build command: `npm run build`
- Output: `dist`

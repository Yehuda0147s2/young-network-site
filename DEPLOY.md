# Deploy (Young Network Astro Site)

## Before pushing
Fill the TODO values in `src/consts.ts`:
- `SITE.url` = your real public domain (e.g. `https://youngnetwork.com`)
- `SITE.youtubeChannelUrl` / `SITE.youtubeChannelId`
- `SITE.contactEmail`
- `SITE.googleSiteVerification` (Google Search Console HTML tag value)

Also update:
- `astro.config.mjs` -> `site`
- `public/robots.txt` -> Sitemap URL domain

## Build locally (verify)
```bash
npm install
npm run build
npm run preview
```

## Cloudflare Pages (recommended for static Astro)
1. Push this repo to GitHub.
2. Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git.
3. Framework preset: **Astro**
4. Build command:
```bash
npm run build
```
5. Build output directory:
```bash
dist
```
6. Deploy.

One-command deploy (after `npm install` and Cloudflare login):
```bash
npx wrangler pages deploy dist --project-name young-network-site
```

## Vercel
1. Push repo to GitHub.
2. Import project in Vercel (Framework: Astro).
3. Build command: `npm run build`
4. Output: `dist`

CLI:
```bash
npx vercel --prod
```

## After deploy (Google Discover / Search Console)
1. Open Google Search Console and add a **URL prefix** property for your domain.
2. Choose **HTML tag** verification and copy only the `content` value.
3. Paste it into `src/consts.ts` -> `googleSiteVerification`, rebuild, deploy.
4. In Search Console, submit `https://YOUR-DOMAIN.com/sitemap-index.xml` (and/or `/sitemap.xml`).
5. Use URL Inspection to request indexing for the homepage and key posts.
6. Confirm `robots.txt` allows crawling and pages include `max-image-preview:large`.

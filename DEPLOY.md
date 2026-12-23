# Deploy (Young Network Astro Site)

## Before pushing
Fill the TODO values in `src/consts.ts`:
- `SITE.url` = your real public domain (set automatically after first deploy; see below)
- `SITE.youtubeChannelUrl` / `SITE.youtubeChannelId`
- `SITE.contactEmail`
- `SITE.googleSiteVerification` (Google Search Console HTML tag value)

`astro.config.mjs` reads `SITE.url` dynamically from `src/consts.ts`. `robots.txt` is generated dynamically from `SITE.url`.

## Build locally (verify)
```bash
npm install
npm run build
npm run preview
```

## Cloudflare Pages (recommended)
### One-time login + first deploy
```bash
cd C:\Users\yehud\TOOLS\workspace\engineering\young-network
npx wrangler login
npm run build
npx wrangler pages deploy dist --project-name young-network
```
Wrangler will print the live URL (usually `https://young-network.pages.dev`).

After the first deploy, set `SITE.url` in `src/consts.ts` to the exact live HTTPS URL, then rebuild + redeploy:
```bash
npm run build
npx wrangler pages deploy dist --project-name young-network
```

### GitHub Actions auto-rebuild (already configured)
Workflow: `.github/workflows/deploy.yml`
- Triggers: push to `main`, every 6 hours (`0 */6 * * *`), manual `workflow_dispatch`
- Builds and deploys to Cloudflare Pages automatically (picks up new YouTube RSS uploads)

Required GitHub repo secrets:
- `CLOUDFLARE_API_TOKEN` (Cloudflare API token with Pages edit permission)
- `CLOUDFLARE_ACCOUNT_ID`

## Vercel equivalent
### Manual/CLI
```bash
npx vercel login
npx vercel --prod
```

### Vercel scheduled auto-rebuild
Use Vercel Deploy Hooks + a GitHub Action schedule (or Vercel Cron) to trigger a rebuild every 6 hours:
1. Vercel project -> Settings -> Git -> Deploy Hooks -> create hook (branch `main`)
2. Add GitHub secret `VERCEL_DEPLOY_HOOK_URL`
3. Replace the deploy step in workflow with:
```yaml
- name: Trigger Vercel Deploy Hook
  run: curl -X POST "$VERCEL_DEPLOY_HOOK_URL"
```

## Google Search Console (one-step sync)
1. In Google Search Console, add your live site URL property.
2. Choose **HTML tag** verification and copy only the `content` value.
3. Paste it into `src/consts.ts` -> `googleSiteVerification`.
4. Run:
```bash
npm run gsc:sync
```
This rebuilds and deploys to Cloudflare Pages with the verification tag live.

Then in Search Console click **Verify** and submit:
- `https://YOUR-LIVE-URL/sitemap-index.xml`

## New post generator
Create a Discover-ready post (maxres YouTube thumbnail, required frontmatter):
```bash
npm run new:post -- --title "My New Techno Set" --category Techno --videoId "VIDEO_ID"
```
Optional: `--description "..." --tags "techno,mix,young network"`

## Ads (Google AdSense)
1. Get approved for AdSense and copy your publisher ID (`ca-pub-...`).
2. In `src/consts.ts` set:
   - `adsensePublisherId`
   - `adsenseSlots.home` / `adsenseSlots.post` (create ad units in AdSense)
3. Add `public/ads.txt` with your line, e.g.:
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
4. Run `npm run gsc:sync` to deploy.

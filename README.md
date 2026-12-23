# Young Network Site

Astro static site for Young Network (Music / Techno / Life Tips), deployed to Cloudflare Pages.

## Quick commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Create a new post (Google Discover-ready)

```bash
npm run new:post -- --title "My New Techno Set" --category Techno --videoId "VIDEO_ID"
```

Options:
- `--title` (required)
- `--category` Music | Techno | Life-Tips (default: Music)
- `--videoId` YouTube video ID (sets embed + maxres thumbnail)
- `--description` optional custom description
- `--tags` comma-separated tags

The generator creates `src/content/posts/<slug>.md` with today's date, required frontmatter, and a high-res `maxresdefault.jpg` YouTube thumbnail (>=1200px wide) for Discover-friendly cards.

## Deploy / sync

```bash
npm run gsc:sync
```

See `DEPLOY.md` for full deployment and GSC steps.
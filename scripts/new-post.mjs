#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const getArg = (name) => {
  const i = args.findIndex((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (i === -1) return '';
  const eq = args[i].indexOf('=');
  if (eq !== -1) return args[i].slice(eq + 1);
  return args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : '';
};

const title = getArg('title').trim();
const categoryRaw = getArg('category').trim().toLowerCase();
const videoId = getArg('videoId').trim();
const descriptionArg = getArg('description').trim();
const tagsArg = getArg('tags').trim();

const categories = {
  music: 'music',
  techno: 'techno',
  'life-tips': 'life-tips',
  lifetips: 'life-tips',
  life: 'life-tips'
};

if (!title) {
  console.error('Usage: npm run new:post -- --title "My Post" --category Techno [--videoId VIDEO_ID] [--description "..."] [--tags "tag1,tag2"]');
  process.exit(1);
}

const category = categories[categoryRaw] || 'music';
if (categoryRaw && !categories[categoryRaw]) {
  console.error(`Unknown category "${categoryRaw}". Use: Music | Techno | Life-Tips`);
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-')
  .slice(0, 80) || `post-${Date.now()}`;

const today = new Date().toISOString().slice(0, 10);
const description = descriptionArg || `${title} — a new ${category.replace('-', ' ')} post from Young Network.`;
const tags = (tagsArg ? tagsArg.split(',') : [category.replace('-', ' '), 'Young Network'])
  .map((t) => t.trim())
  .filter(Boolean);

const heroImage = videoId
  ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  : 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1600&h=900&fit=crop&auto=format&q=80';
const heroAlt = videoId ? `${title} YouTube thumbnail` : `${title} cover image`;

const fm = [
  '---',
  `title: ${JSON.stringify(title)}`,
  `description: ${JSON.stringify(description)}`,
  `publishDate: ${today}`,
  `updatedDate: ${today}`,
  `author: "Young Network"`,
  `category: "${category}"`,
  `tags: [${tags.map((t) => JSON.stringify(t)).join(', ')}]`,
  `heroImage: ${JSON.stringify(heroImage)}`,
  `heroImageAlt: ${JSON.stringify(heroAlt)}`,
  'heroImageWidth: 1280',
  'heroImageHeight: 720',
  ...(videoId ? [`videoId: ${JSON.stringify(videoId)}`] : []),
  'featured: false',
  'draft: false',
  '---',
  '',
  description,
  '',
  videoId ? '## Watch\n\nThe full video is embedded above.\n' : '## Notes\n\nWrite your post here.\n'
].join('\n');

const outDir = path.join(process.cwd(), 'src', 'content', 'posts');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${slug}.md`);
if (fs.existsSync(outPath)) {
  console.error(`File already exists: ${outPath}`);
  process.exit(1);
}
fs.writeFileSync(outPath, fm, 'utf8');
console.log(`Created: ${outPath}`);

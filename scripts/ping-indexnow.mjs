#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const SITE_HOST = 'young-network.pages.dev';
const SITE_URL = `https://${SITE_HOST}`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const KEY = '358a476bc2f1d09e';
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;

const PRIORITY_URLS = [
  `${SITE_URL}/posts/magic-hat-release-young-network/`,
  `${SITE_URL}/posts/youngkush-small-moments-400-shekels-shorts/`,
  `${SITE_URL}/posts/melodic-dark-techno-production-tricks/`,
  `${SITE_URL}/posts/independent-artist-music-brand-youtube-shorts-tiktok/`,
  `${SITE_URL}/posts/morning-night-routines-creative-minds-sharp/`
];

async function readSitemapUrls() {
  const local = path.join(process.cwd(), 'dist', 'sitemap-0.xml');
  let xml = '';
  if (fs.existsSync(local)) {
    xml = fs.readFileSync(local, 'utf8');
  } else {
    const res = await fetch(`${SITE_URL}/sitemap-0.xml`);
    if (!res.ok) throw new Error(`Failed to fetch sitemap: HTTP ${res.status}`);
    xml = await res.text();
  }
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  return urls.filter((u) => u.startsWith(SITE_URL));
}

async function submitIndexNow(urls) {
  const body = {
    host: SITE_HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls
  };
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body)
  });
  const text = await res.text().catch(() => '');
  return { status: res.status, ok: res.ok, body: text.slice(0, 300) };
}

function printPriorityList() {
  console.log('\nGoogle Search Console — URL Inspection (copy/paste these):');
  for (const url of PRIORITY_URLS) {
    console.log(url);
  }
}

async function main() {
  const urls = await readSitemapUrls();
  const unique = [...new Set(urls)];
  console.log(`Found ${unique.length} URL(s) in sitemap-0.xml`);
  try {
    const result = await submitIndexNow(unique);
    console.log(`IndexNow response: HTTP ${result.status}${result.ok ? ' (ok)' : ''}`);
    if (result.body) console.log(`IndexNow body: ${result.body}`);
    if (!result.ok) {
      console.log('Note: IndexNow may reject if the key file is not live yet. Deploy first, then rerun.');
    }
  } catch (err) {
    console.log(`IndexNow submit failed: ${err instanceof Error ? err.message : String(err)}`);
    console.log('Note: You can still submit URLs manually in Google Search Console URL Inspection.');
  }
  printPriorityList();
}

main().catch((err) => {
  console.error(err);
  printPriorityList();
  process.exit(1);
});

import { SITE } from '../consts';

export type YouTubeVideo = {
  id: string;
  title: string;
  published: string;
  thumbnail: string;
  url: string;
};

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${SITE.youtubeChannelId}`;

export const FALLBACK_VIDEOS: YouTubeVideo[] = [
  {
    id: 'PJVIEv5D2N4',
    title: 'Netanyahu - The Magic Hat Song (Official Music Video)',
    published: '2026-12-23T00:00:00Z',
    thumbnail: 'https://i.ytimg.com/vi/PJVIEv5D2N4/maxresdefault.jpg',
    url: 'https://www.youtube.com/watch?v=PJVIEv5D2N4'
  },
  {
    id: 'dVooX6MYMzA',
    title: 'YoungKush — One Day (Official Music Video) | Anime AMV',
    published: '2026-12-01T00:00:00Z',
    thumbnail: 'https://i.ytimg.com/vi/dVooX6MYMzA/maxresdefault.jpg',
    url: 'https://www.youtube.com/watch?v=dVooX6MYMzA'
  }
];

function pickTag(block: string, tag: string): string {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return m ? m[1].replace('<![CDATA[', '').replace(']]>', '').trim() : '';
}

function pickThumb(block: string, videoId: string): string {
  const m = block.match(/<media:thumbnail[^>]*url="([^"]+)"/i);
  if (m?.[1]) return m[1];
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
}

export async function getYouTubeVideos(limit = 6): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(FEED_URL, { headers: { 'user-agent': 'YoungNetworkSite/1.0' } });
    if (!res.ok) throw new Error(`YouTube feed HTTP ${res.status}`);
    const xml = await res.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
    const videos = entries.map((entry) => {
      const id = pickTag(entry, 'yt:videoId');
      const title = pickTag(entry, 'title') || 'YouTube video';
      const published = pickTag(entry, 'published') || new Date().toISOString();
      return {
        id,
        title,
        published,
        thumbnail: pickThumb(entry, id) || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`
      } satisfies YouTubeVideo;
    }).filter((v) => v.id);

    return videos.length ? videos.slice(0, limit) : FALLBACK_VIDEOS.slice(0, limit);
  } catch (err) {
    console.warn('[youtubeFeed] Falling back to static videos:', err);
    return FALLBACK_VIDEOS.slice(0, limit);
  }
}

export const SITE = {
  name: 'Young Network',
  title: 'Young Network — Music, Techno & Life Tips',
  description: 'Young Network covers electronic music, techno culture, production, and practical life tips with videos and articles.',
  url: 'https://youngnetworknews.blogspot.com', // TODO: replace with your real domain (e.g. https://youngnetwork.com)
  author: 'Young Network',
  youtubeChannelUrl: 'https://www.youtube.com/@YoungNetworkOfficial', // TODO: confirm your YouTube channel URL
  youtubeChannelId: '', // TODO: optional YouTube channel ID (e.g. UC4XxycwvSTNNvMbvjRbP2Eg)
  youtubeChannelName: 'Young Network Official',
  contactEmail: 'your-email@example.com', // TODO: replace with your real contact email
  googleSiteVerification: '', // TODO: paste Google Search Console HTML-tag verification code here
  social: {
    youtube: 'https://www.youtube.com/@YoungNetworkOfficial',
    instagram: 'https://www.instagram.com/youngnetworkofficialpro/',
    tiktok: 'https://www.tiktok.com/@youngkush0147s'
  }
};

export const CATEGORIES = [
  { slug: 'music', label: 'Music', description: 'Releases, production, gear and music culture.' },
  { slug: 'techno', label: 'Techno', description: 'Techno culture, mixes, events and underground sound.' },
  { slug: 'life-tips', label: 'Life Tips', description: 'Practical habits, mindset and creator life lessons.' }
] as const;

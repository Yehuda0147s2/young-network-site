export const SITE = {
  name: 'Young Network',
  title: 'Young Network (YN / BrightBolt) — Music, Techno & Life Tips',
  description: 'Young Network (YN / BrightBolt) covers electronic music, techno culture, production, and practical life tips with videos and articles.',
  url: 'https://young-network.pages.dev', // Cloudflare Pages default; replace with actual live URL after first deploy
  author: 'Young Network',
  youtubeChannelUrl: 'https://www.youtube.com/@YoungNetworkOfficial',
  youtubeChannelId: 'UC4XxycwvSTNNvMbvjRbP2Eg',
  youtubeChannelName: 'Young Network Official',
  contactEmail: 'your-email@example.com', // TODO: replace with your real contact email
  googleSiteVerification: '', // TODO: paste Google Search Console HTML-tag verification code here
  adsensePublisherId: 'ca-pub-1635398543381416',
  adsenseSlots: {
    home: '',   // TODO: AdSense ad slot ID for homepage
    post: ''    // TODO: AdSense ad slot ID for post pages
  },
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

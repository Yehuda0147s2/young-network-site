export interface FeaturedVideo {
  id: string;
  title: string;
  /** Display duration (e.g. "0:45" / "3:12"). Safe fallback label until exact mm:ss is confirmed. */
  durationLabel: string;
  watchUrl: string;
  thumbnailUrl?: string;
}

export interface ChannelLink {
  key: 'yk' | 'yn' | 'uplifting' | 'youngmasterkids' | 'milofriends';
  shortLabel: string;
  name: string;
  handle: string;
  url: string;
  subscribeUrl: string;
  description: string;
  accent: string;
}

export const SITE = {
  name: 'Young Network',
  title: 'Young Network (YN / BrightBolt) - Music, Techno & Life Tips',
  description: 'Young Network (YN / BrightBolt) covers electronic music, techno culture, production, and practical life tips with videos and articles.',
  url: 'https://young-network.pages.dev', // Cloudflare Pages default; replace with actual live URL after first deploy
  author: 'Young Network',
  youtubeChannelUrl: 'https://www.youtube.com/@YoungNetworkOfficial',
  youtubeChannelId: 'UC4XxycwvSTNNvMbvjRbP2Eg',
  youtubeChannelName: 'Young Network Official',
  contactEmail: 'yehuda0147s2@gmail.com',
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

export const CHANNELS: ChannelLink[] = [
  {
    key: 'yn',
    shortLabel: 'YN',
    name: 'Young Network Official',
    handle: '@YoungNetworkOfficial',
    url: 'https://www.youtube.com/@YoungNetworkOfficial',
    subscribeUrl: 'https://www.youtube.com/@YoungNetworkOfficial?sub_confirmation=1',
    description: 'Music, techno culture, visuals, and creator updates from the Young Network hub.',
    accent: '#22f3ff'
  },
  {
    key: 'yk',
    shortLabel: 'YK',
    name: 'Ultra YoungKush',
    handle: '@UltraYoungKush',
    url: 'https://www.youtube.com/channel/UC3oZiJ7KByUfNI-G19pa8yA',
    subscribeUrl: 'https://www.youtube.com/channel/UC3oZiJ7KByUfNI-G19pa8yA?sub_confirmation=1',
    description: 'YoungKush music, GTA stories, anime visuals, and high-energy creative drops.',
    accent: '#ff2ea6'
  },
  {
    key: 'uplifting',
    shortLabel: 'Uplifting',
    name: 'TheBrightBolt (Uplifting)',
    handle: '@TheBrightBolt',
    url: 'https://www.youtube.com/@TheBrightBolt',
    subscribeUrl: 'https://www.youtube.com/@TheBrightBolt?sub_confirmation=1',
    description: 'Feel-good moments, positive stories, and uplifting energy across the YOUNG NETWORK creator network.',
    accent: '#7dffbf'
  },
  {
    key: 'youngmasterkids',
    shortLabel: 'Kids',
    name: 'YoungMaster Kids',
    handle: '@YoungMasterKids',
    url: 'https://www.youtube.com/@YoungMasterKids',
    subscribeUrl: 'https://www.youtube.com/@YoungMasterKids?sub_confirmation=1',
    description: 'Fun, kid-friendly videos and learning moments for younger viewers.',
    accent: '#ffd166'
  },
  {
    key: 'milofriends',
    shortLabel: 'Milo',
    name: 'Milo Friends Learning',
    handle: '@MiloFriendsLearning-u5t',
    url: 'https://www.youtube.com/@MiloFriendsLearning-u5t',
    subscribeUrl: 'https://www.youtube.com/@MiloFriendsLearning-u5t?sub_confirmation=1',
    description: 'Friendly learning videos and educational content made for kids and families.',
    accent: '#7c5cff'
  }
];

export const CATEGORIES = [
  { slug: 'music', label: 'Music', description: 'Releases, production, gear and music culture.' },
  { slug: 'techno', label: 'Techno', description: 'Techno culture, mixes, events and underground sound.' },
  { slug: 'life-tips', label: 'Life Tips', description: 'Practical habits, mindset and creator life lessons.' }
] as const;

export const FEATURED_VIDEOS: FeaturedVideo[] = [
  {
    id: 't3zkyW9FLPU',
    title: 'אזהרת עוקץ: אתר תכשיטים מזויף yaelarijewels.com | Young Network',
    durationLabel: '1:03',
    watchUrl: 'https://youtube.com/shorts/t3zkyW9FLPU',
    thumbnailUrl: 'https://i.ytimg.com/vi/t3zkyW9FLPU/hqdefault.jpg'
  },
  {
    id: 'PJVIEv5D2N4',
    title: 'Netanyahu - The Magic Hat Song (Official Music Video)',
    durationLabel: '1:00',
    watchUrl: 'https://www.youtube.com/watch?v=PJVIEv5D2N4',
    thumbnailUrl: 'https://i.ytimg.com/vi/PJVIEv5D2N4/hqdefault.jpg'
  }
];


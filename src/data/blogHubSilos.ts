/** Topic hubs on /blog/ — internal links for crawl paths (one primary URL per silo). */
export interface BlogHubSilo {
  id: string;
  title: string;
  links: { href: string; label: string }[];
}

export const BLOG_HUB_SILOS: BlogHubSilo[] = [
  {
    id: 'buy',
    title: 'Buy & checkout',
    links: [
      { href: '/blog/buy-guide/', label: 'How to buy 2026' },
      { href: '/blog/use-codes/', label: 'Activate after checkout' },
      { href: '/blog/lite-vs-pro/', label: 'Lite vs Pro' },
      { href: '/blog/elite/', label: 'Elite tier' },
      { href: '/products/red-dead-2-cheats/', label: 'Products hub' },
    ],
  },
  {
    id: 'combat',
    title: 'ESP, aim & map',
    links: [
      { href: '/blog/esp/', label: 'ESP guide' },
      { href: '/blog/aimbot/', label: 'Soft aim / aimbot' },
      { href: '/blog/map-overlay/', label: 'Map overlay' },
      { href: '/blog/fov/', label: 'FOV tuning' },
      { href: '/blog/features/', label: 'Feature map' },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & Rockstar AC',
    links: [
      { href: '/blog/are-red-dead-2-cheats-safe/', label: 'Are cheats safe?' },
      { href: '/blog/patch-day/', label: 'Patch day' },
      { href: '/blog/red-dead-2-anti-cheat-undetected/', label: 'Anti-cheat notes' },
      { href: '/blog/eac-error/', label: 'Loader / AC errors' },
      { href: '/blog/undetected-red-dead-2-cheats/', label: 'Undetected hygiene' },
    ],
  },
  {
    id: 'utility',
    title: 'Utilities & recovery',
    links: [
      { href: '/blog/hwid/', label: 'HWID setup' },
      { href: '/products/red-dead-2-cheats/hwid-spoofer/', label: 'HWID Spoofer' },
      { href: '/products/red-dead-2-cheats/ugc/', label: 'UGC recovery' },
      { href: '/blog/stream-proof/', label: 'Stream proof' },
      { href: '/blog/external/', label: 'External loader' },
    ],
  },
  {
    id: 'myths',
    title: 'Myths & compatibility',
    links: [
      { href: '/blog/money/', label: 'Money glitch truth' },
      { href: '/blog/free/', label: 'Free cheat risks' },
      { href: '/blog/cheat-codes/', label: 'Cheat codes vs loader' },
      { href: '/blog/steam/', label: 'Steam PC setup' },
      { href: '/blog/settings/', label: 'Game settings baseline' },
    ],
  },
];
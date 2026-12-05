/** Topic hubs on /blog/ — one primary link per silo (no duplicate hrefs). */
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
      { href: '/blog/buy-guide/', label: 'How to buy (2026)' },
      { href: '/blog/lite-vs-pro/', label: 'Lite vs Pro' },
      { href: '/products/hunger-cheats/', label: 'Products hub' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/use-codes/', label: 'After checkout setup' },
    ],
  },
  {
    id: 'combat',
    title: 'ESP, aim & map',
    links: [
      { href: '/blog/esp/', label: 'ESP guide' },
      { href: '/blog/aimbot/', label: 'Soft aim' },
      { href: '/blog/hunger-aimbot-esp-explained/', label: 'Aim + ESP overview' },
      { href: '/blog/map-overlay/', label: 'Map overlay' },
      { href: '/products/hunger-cheats/lite/', label: 'Buy Lite ESP' },
      { href: '/products/hunger-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & EAC',
    links: [
      { href: '/blog/are-hunger-cheats-safe/', label: 'Ban risk before buy' },
      { href: '/status/', label: 'Live status' },
      { href: '/blog/patch-day/', label: 'Patch day' },
      { href: '/blog/eac-error/', label: 'EAC errors' },
    ],
  },
  {
    id: 'recovery',
    title: 'HWID & accounts',
    links: [
      { href: '/blog/hwid/', label: 'HWID guide' },
      { href: '/products/hunger-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/hunger-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/hunger-accounts/', label: 'Accounts after ban' },
    ],
  },
];
/**
 * Unique titles, meta descriptions (≤150 chars), and on-page H1/H2 per route.
 * Aligned to Hunger cheat SERPs: ESP, aimbot, radar, loot ESP, EAC, HWID.
 */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  /** Optional visible subheading (e.g. blog index). */
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Hunger Cheats for HUNGER (2026) | Aimbot, ESP & Wallhack',
    description:
      'HUNGER on Steam PC: private aimbot, player ESP, infected & loot wallhack, HWID tools. Pick Lite or Pro—check status first, then buy.',
    h1: 'Hunger Cheats',
  },
  '/products/hunger-cheats/': {
    title: 'Buy Hunger Cheats | Lite ESP, Pro Aimbot & Utilities',
    description:
      'Shop HUNGER Lite ESP or Pro aimbot on Steam PC. About $35/30 days or $150 lifetime on checkout—verify live status before you pay.',
    h1: 'Buy Hunger Cheats',
  },
  '/products/hunger-cheats/lite/': {
    title: 'HUNGER Lite Cheat | Player, Infected & Loot ESP',
    description:
      'Lite tier: player ESP, infected tags, chest/crate loot ESP, 2D radar & stream-proof overlay—awareness without aimbot on Steam PC.',
    h1: 'HUNGER Lite ESP',
  },
  '/products/hunger-cheats/pro/': {
    title: 'HUNGER Pro Cheat | Aimbot, Triggerbot & Full ESP',
    description:
      'Pro adds aimbot, bullet prediction, triggerbot, no recoil & no spread on top of Lite ESP. Private menu for Windows Steam HUNGER runs.',
    h1: 'HUNGER Pro Aimbot & ESP',
  },
  '/products/hunger-cheats/unlock-all/': {
    title: 'HUNGER Skin Changer | Unlock All Cosmetics Preview',
    description:
      'Preview HUNGER skins and menu cosmetics on your client before you buy. Standalone checkout—see what is local-only vs live servers.',
    h1: 'HUNGER Skin Changer & Unlock All',
  },
  '/products/hunger-cheats/hwid-spoofer/': {
    title: 'HUNGER HWID Spoofer | Fix EAC Hardware Ban',
    description:
      'Reset disk, MAC & GPU IDs after Easy Anti-Cheat HWID flags. Step-by-step spoofer guides plus Discord help on hunger-cheats.org.',
    h1: 'HUNGER HWID Spoofer, Reset Hardware Ban',
  },
  '/products/hunger-cheats/ugc/': {
    title: 'HUNGER UGC | Steam & EAC Ban Appeal Help',
    description:
      'Organize Steam and EAC appeals with case notes, evidence checklists & status tracking—know your odds before you rebuy keys.',
    h1: 'HUNGER UGC, Account Recovery & Appeals',
  },
  '/products/hunger-cheats/utilities/': {
    title: 'HUNGER Utilities | Compare Spoofer & Skin Tools',
    description:
      'Side-by-side HWID spoofer, skin changer & Cloud DMA add-ons. Feature lists, honest limits & checkout links for HUNGER utilities.',
    h1: 'HUNGER Cheat Utilities, HWID',
  },
  '/blog/': {
    title: 'HUNGER Cheat Guides (2026) | ESP, Aimbot & EAC',
    description:
      'Expert guides for HUNGER cheats: ESP vs aimbot, loot radar, patch day, HWID reset, checkout safety & EAC realism on Steam PC.',
    h1: 'HUNGER Cheat & Hack Guides',
    h2: 'ESP, Aimbot & HWID Help',
  },
  '/forum/': {
    title: 'Hunger Cheats Forum | Lite vs Pro & Loader Q&A',
    description:
      'Buyer threads on HUNGER ESP presets, aimbot smoothing, EAC errors, tier picks & loader setup—community answers before checkout.',
    h1: 'Hunger Cheats Forum, Buyer Q&A',
  },
  '/reviews/': {
    title: 'Hunger Cheats Reviews | Lite, Pro & Spoofer Ratings',
    description:
      'Real buyer ratings for HUNGER Lite, Pro, HWID spoofer & utilities—patch speed, support quality & what worked after checkout.',
    h1: 'Hunger Cheats Reviews & Ratings',
  },
  '/faq/': {
    title: 'Hunger Cheats FAQ | Ban Risk, EAC & Pricing',
    description:
      'Pre-purchase FAQ: Windows setup, Steam-only play, ban risk, monthly vs lifetime keys, loader delivery & HWID spoofer rules.',
    h1: 'Hunger Cheats FAQ',
  },
  '/terms/': {
    title: 'Hunger Cheats Terms of Sale | License & Refunds',
    description:
      'Terms for Hunger Cheats licenses: personal use, digital delivery, refund limits, ban disclaimers & acceptable use on hunger-cheats.org.',
    h1: 'Terms of Sale',
  },
  '/about/': {
    title: 'About Hunger Cheats | Editors, Status & Trust',
    description:
      'Meet the hunger-cheats.org editorial team—how we verify status after EAC patches and why we are not affiliated with Valve or GOOD FUN.',
    h1: 'About Hunger Cheats',
  },
  '/status/': {
    title: 'HUNGER Cheat Status | Lite, Pro & Loader Online',
    description:
      'Live hunger-cheats.org status for Lite, Pro & utilities—online, testing or offline. Check here before checkout or injecting after patches.',
    h1: 'Live status',
  },
  '/support/': {
    title: 'Hunger Cheats Support | Discord Tickets & Setup',
    description:
      'Open a Discord ticket for loader setup, EAC errors, checkout issues or HWID spoofer help. Include order ID, Windows build & patch date.',
    h1: 'Hunger Cheats Support',
  },
  '/privacy/': {
    title: 'Privacy Policy | hunger-cheats.org',
    description:
      'How hunger-cheats.org handles cookies, analytics, Discord tickets & checkout partners—and what we store when you browse or buy.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Hunger Cheats',
    description:
      'That URL is gone. Return to Hunger Cheats home, product hub, guides or support to find ESP, aimbot & utility checkout on Steam PC.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
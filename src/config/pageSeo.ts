/**
 * Unique titles/descriptions/h1 per route — aligned to high-intent Red Dead Redemption cheat SERPs.
 * Titles ~50–60 chars; descriptions ~140–155 chars.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Red Dead Redemption Cheats 2026 | ESP, Soft Aim & Spoofer',
    description:
      'Red Dead Redemption hacks and cheats: ESP, soft aim, HWID spoofer and UGC for Story and Red Dead Online on Steam PC. Check live status before checkout.',
    h1: 'Red Dead Redemption Cheats',
  },
  '/products/red-dead-2-cheats/': {
    title: 'Buy Red Dead Redemption Cheats 2026 | Hacks Elite & Spoofer',
    description:
      'Buy Red Dead Redemption cheats: Elite ESP, soft aim, HWID spoofer, UGC and Cloud DMA for Steam PC. Check Rockstar patch status before checkout.',
    h1: 'Buy Red Dead Redemption Cheats',
  },
  '/products/red-dead-2-cheats/elite/': {
    title: 'Buy Red Dead Redemption Elite Hacks | Full ESP & Aimbot',
    description:
      'Buy Red Dead Redemption Elite hacks: ESP, soft aim, skin unlock and priority patch updates for Story, Red Dead Online and ranked play.',
    h1: 'Red Dead Redemption Elite Hacks — Full Mod Menu & ESP Suite',
  },
  '/products/red-dead-2-cheats/hwid-spoofer/': {
    title: 'Red Dead Redemption HWID Spoofer | Reset Hardware Ban',
    description:
      'Buy a Red Dead Redemption HWID spoofer to rotate disk, MAC and GPU IDs after Rockstar Anti-Cheat flags your hardware. Portal setup and Discord support included.',
    h1: 'Red Dead Redemption HWID Spoofer — Reset Hardware Ban on PC',
  },
  '/products/red-dead-2-cheats/ugc/': {
    title: 'Red Dead Redemption UGC Tools | Account & Ban Recovery',
    description:
      'Buy Red Dead Redemption UGC unban tools for Steam holds, bans and restrictions—document cases, track status and rebuild access with structured appeals.',
    h1: 'Red Dead Redemption UGC Tools — Account & Ban Recovery',
  },
  '/products/red-dead-2-cheats/utilities/': {
    title: 'Red Dead Redemption Cheats Utilities | HWID Spoofer & UGC',
    description:
      'Buy Red Dead Redemption hacks utilities—compare HWID Spoofer vs UGC recovery use cases, feature lists and product pages. Skin unlock ships with Elite.',
    h1: 'Red Dead Redemption Cheats Utilities — HWID Spoofer & UGC',
  },
  '/blog/': {
    title: 'Red Dead Redemption Cheats Guides | ESP Aimbot & Setup',
    description:
      'Read Red Dead Redemption hacks buy guides—ESP, aimbot, FOV, HWID recovery after bans, and loader setup notes for Windows Steam.',
    h1: 'Red Dead Redemption Cheat Guides — ESP, Aimbot & HWID Help',
  },
  '/forum/': {
    title: 'Red Dead Redemption Cheats Forum | Setup & Patch Talk',
    description:
      'Buyer Q&A for Red Dead Redemption on PC—ESP presets, loader issues, patch days, and picking a tier without drowning in jargon.',
    h1: 'Red Dead Redemption Cheats Forum',
  },
  '/reviews/': {
    title: 'Red Dead Redemption Cheats Reviews | Verified Ratings 2026',
    description:
      'Buyer reviews for Red Dead Redemption Elite, HWID Spoofer and UGC—ratings and notes from customers after checkout on reddead2cheats.net.',
    h1: 'Red Dead Redemption Cheats Reviews',
  },
  '/faq/': {
    title: 'Red Dead Redemption Cheats FAQ | Setup & Ban Risk Before Buy',
    description:
      'Red Dead Redemption hacks FAQ before you buy: Windows, Steam setup, Elite modules, ban risk, checkout delivery and HWID resets.',
    h1: 'Red Dead Redemption Cheats FAQ',
  },
  '/terms/': {
    title: 'Red Dead Redemption Cheats Terms of Sale | License Refund Rules',
    description:
      'Legal terms for purchasing Red Dead Redemption hacks licenses on reddead2cheats.net—delivery, personal-use limits, refunds, ban risk and acceptable use.',
    h1: 'Red Dead Redemption Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About Red Dead Redemption Cheats | Store and Support',
    description:
      'About Red Dead Redemption Cheats: buy Red Dead Redemption hacks for Story and Red Dead Online—tiers, utilities, patch-day loader updates and Discord support.',
    h1: 'About Red Dead Redemption Cheats — Store & Support',
  },
  '/support/': {
    title: 'Red Dead Redemption Cheats Support | Loader & Checkout Help',
    description:
      'Red Dead Redemption hacks Discord support for loader errors, HWID Spoofer setup and checkout help. Open a ticket with your order ID, issue type and screenshots.',
    h1: 'Red Dead Redemption Cheats Support',
  },
  '/privacy/': {
    title: 'Red Dead Redemption Cheats Privacy Policy | Cookies & Data',
    description:
      'Privacy policy for reddead2cheats.net—cookies, analytics, Discord ticket data, checkout partners, retention and your rights when browsing or purchasing.',
    h1: 'Red Dead Redemption Cheats Privacy Policy',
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
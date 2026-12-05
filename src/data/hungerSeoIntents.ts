import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const HUNGER_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'loader status, last update, testing, detected, patch notes, EAC, private menu keys',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'player ESP, infected ESP, skeleton ESP, box ESP, wallhack, loot ESP, chest ESP, crate ESP, extraction ESP, 2D radar, stream-proof',
    path: '/products/hunger-cheats/lite/',
    note: 'Awareness tier; no aimbot.',
  },
  {
    id: 'pro-aim',
    terms:
      'aimbot, bullet prediction, triggerbot, no recoil, no spread, silent aim, memory aim, weapon mods',
    path: '/products/hunger-cheats/pro/',
    note: 'Combat modules on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms: 'skin changer, cosmetic preview, unlock all',
    path: '/products/hunger-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms: 'HWID spoofer, hardware ban, EAC HWID',
    path: '/products/hunger-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags.',
  },
  {
    id: 'ugc',
    terms: 'account recovery, appeal, ban dispute, UGC',
    path: '/products/hunger-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms: 'buy Hunger Cheats, monthly license, lifetime cheat, checkout, private menu',
    path: '/products/hunger-cheats/',
    note: 'On-site /go/* hops to partner checkout.',
  },
  {
    id: 'blog-aim',
    terms: 'aimbot, bullet prediction, triggerbot, no recoil, no spread settings',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms: 'ESP wallhack, player ESP, infected ESP, skeleton ESP, box ESP',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-loot',
    terms: 'loot ESP, chest ESP, crate ESP, extraction ESP',
    path: '/blog/loot/',
    note: 'Pickup and extraction markers.',
  },
  {
    id: 'blog-radar',
    terms: '2D radar, map overlay, radar hack',
    path: '/blog/map-overlay/',
    note: 'Compact radar vs on-screen ESP.',
  },
  {
    id: 'blog-stream',
    terms: 'stream-proof menu, OBS, capture cards',
    path: '/blog/stream-proof/',
    note: 'Creators; overlay hidden from software capture.',
  },
  {
    id: 'blog-eac',
    terms: 'EAC errors, patch day, undetected status',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-safe',
    terms: 'are cheats safe, ban risk, EAC',
    path: '/blog/are-hunger-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` only — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'Hunger Cheats',
    'HUNGER aimbot',
    'infected ESP',
    'loot ESP',
    'loader status',
    'HWID spoofer',
    'monthly license',
  ],
  '/status/': [
    'HUNGER loader status',
    'last update',
    'testing',
    'detected',
    'EAC patch notes',
    'private menu',
  ],
  '/products/hunger-cheats/': [
    'buy Hunger Cheats',
    'Lite vs Pro',
    'monthly license',
    'lifetime cheat',
    'checkout',
    'stream-proof',
  ],
  '/products/hunger-cheats/lite/': [
    'HUNGER player ESP',
    'infected ESP',
    'chest ESP',
    'extraction ESP',
    '2D radar',
    'skeleton ESP',
    'stream-proof',
  ],
  '/products/hunger-cheats/pro/': [
    'HUNGER aimbot',
    'bullet prediction',
    'triggerbot',
    'no recoil',
    'no spread',
    'weapon mods',
  ],
  '/products/hunger-cheats/unlock-all/': [
    'HUNGER skin changer',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/hunger-cheats/hwid-spoofer/': [
    'HUNGER HWID spoofer',
    'hardware ban',
    'EAC spoofer',
  ],
  '/products/hunger-cheats/ugc/': ['HUNGER UGC', 'account recovery', 'ban appeal'],
  '/products/hunger-cheats/utilities/': [
    'HWID spoofer',
    'UGC',
    'skin changer bundle',
  ],
  '/blog/aimbot/': [
    'HUNGER aimbot',
    'bullet prediction',
    'triggerbot',
    'no recoil',
    'no spread',
  ],
  '/blog/esp/': [
    'HUNGER ESP',
    'infected ESP',
    'box ESP',
    'skeleton ESP',
    'wallhack',
  ],
  '/blog/loot/': [
    'loot ESP',
    'chest ESP',
    'crate ESP',
    'extraction ESP',
  ],
  '/blog/map-overlay/': [
    'HUNGER 2D radar',
    'radar hack',
    'map overlay',
  ],
  '/blog/stream-proof/': [
    'stream-proof menu',
    'OBS safe overlay',
    'HUNGER creators',
  ],
  '/blog/': ['HUNGER guides', 'ESP', 'aimbot', 'patch day', 'EAC'],
  '/faq/': ['HUNGER FAQ', 'monthly vs lifetime', 'ban risk', 'EAC', 'checkout'],
  '/reviews/': ['HUNGER reviews', 'Lite', 'Pro', 'HWID spoofer'],
};

export function getMetaKeywordsForPath(pathname: string): string | undefined {
  const path = normalizeSeoPath(pathname);
  const terms = PAGE_META_KEYWORDS[path];
  if (!terms?.length) return undefined;
  return terms.join(', ');
}
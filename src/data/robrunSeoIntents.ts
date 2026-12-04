import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const ROB_RUN_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'loader status, last update, undetected, testing, detected, patch notes, EAC, EOS, /status/rob-run',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms: 'ESP, wallhack, chams, camera ESP, cop ESP, robber ESP, squad ESP, 2D radar, loot, vault, container reveal, Looty Bay',
    path: '/products/rob-run-cheats/lite/',
    note: 'Awareness tier; no soft aim.',
  },
  {
    id: 'pro-aim',
    terms: 'aimbot, silent aim, memory aim, trigger, no recoil, internal, external, streamproof',
    path: '/products/rob-run-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms: 'skin changer, cosmetic preview, unlock all',
    path: '/products/rob-run-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms: 'HWID spoofer, built-in spoofer, hardware ban, EAC HWID',
    path: '/products/rob-run-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'account recovery, appeal, ban dispute, UGC',
    path: '/products/rob-run-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms: 'buy ROB RUN cheats, checkout, Digiseller-style secure checkout',
    path: '/products/rob-run-cheats/',
    note: 'On-site /go/* hops to partner checkout.',
  },
  {
    id: 'blog-aim',
    terms: 'aimbot settings, silent vs soft aim',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms: 'ESP wallhack overview',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-loot',
    terms: 'loot ESP, radar',
    path: '/blog/loot/',
    note: 'Loot markers and map overlay.',
  },
  {
    id: 'blog-eac',
    terms: 'EAC errors, patch day',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-safe',
    terms: 'are cheats safe, ban risk',
    path: '/blog/are-rob-run-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'info-speed',
    terms: 'speed hack (informational — official anti-cheat warnings)',
    path: '/blog/are-rob-run-cheats-safe/',
    note: 'Do not sell speed hacks as a product line.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` only — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'ROB RUN cheats',
    'Lite ESP',
    'Pro soft aim',
    'loader status',
    'Looty Bay',
    'HWID spoofer',
    'skin changer',
  ],
  '/status/': [
    'ROB RUN loader status',
    'last update',
    'undetected',
    'testing',
    'detected',
    'EAC patch notes',
    'EOS update',
  ],
  '/products/rob-run-cheats/': [
    'buy ROB RUN cheats',
    'Lite vs Pro',
    'streamproof',
    'internal external',
    'checkout',
  ],
  '/products/rob-run-cheats/lite/': [
    'ROB RUN ESP',
    'wallhack',
    'chams',
    'cop robber ESP',
    'squad ESP',
    'loot ESP',
    '2D radar',
    'Looty Bay',
  ],
  '/products/rob-run-cheats/pro/': [
    'ROB RUN soft aim',
    'silent aim',
    'memory aim',
    'trigger',
    'no recoil',
    'streamproof',
    'internal cheat',
  ],
  '/products/rob-run-cheats/unlock-all/': [
    'ROB RUN skin changer',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/rob-run-cheats/hwid-spoofer/': [
    'ROB RUN HWID spoofer',
    'built-in spoofer',
    'hardware ban',
    'EAC spoofer',
  ],
  '/products/rob-run-cheats/ugc/': ['ROB RUN UGC', 'account recovery', 'ban appeal'],
  '/products/rob-run-cheats/utilities/': [
    'HWID spoofer',
    'UGC',
    'skin changer bundle',
  ],
  '/blog/': ['ROB RUN guides', 'ESP', 'patch day', 'EAC'],
  '/faq/': ['ROB RUN FAQ', 'ban risk', 'EAC', 'checkout'],
  '/reviews/': ['ROB RUN reviews', 'Lite', 'Pro', 'HWID spoofer'],
};

export function getMetaKeywordsForPath(pathname: string): string | undefined {
  const path = normalizeSeoPath(pathname);
  const terms = PAGE_META_KEYWORDS[path];
  if (!terms?.length) return undefined;
  return terms.join(', ');
}
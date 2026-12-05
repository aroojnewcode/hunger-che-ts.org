/**
 * One primary URL per search intent — use on hub pages and internal linking.
 * Secondary URLs support the primary (many are noindex via blog `supportOf`).
 */
export interface SeoIntentRow {
  intent: string;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy / transactional Hunger Cheats',
    primaryPath: '/products/hunger-cheats/',
    primaryLabel: 'Products hub',
    secondary: [
      { path: '/products/hunger-cheats/pro/', label: 'Pro soft aim' },
      { path: '/products/hunger-cheats/lite/', label: 'Lite ESP' },
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/status/', label: 'Loader status' },
    ],
    rule: 'Money intent → hub or tier page; always check status before checkout.',
  },
  {
    intent: 'Safe / status / ban risk',
    primaryPath: '/blog/are-hunger-cheats-safe/',
    primaryLabel: 'Are Hunger Cheats safe?',
    secondary: [
      { path: '/status/', label: 'Live status' },
      { path: '/blog/patch-day/', label: 'Patch day' },
    ],
    rule: 'Undetected/anti-cheat support posts are noindex and canonical here.',
  },
  {
    intent: 'HWID / hardware ban recovery',
    primaryPath: '/products/hunger-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer product',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID setup guide' },
      { path: '/products/hunger-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'Commercial HWID queries → product; how-to → blog.',
  },
  {
    intent: 'Account / UGC recovery',
    primaryPath: '/products/hunger-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [{ path: '/products/hunger-cheats/utilities/', label: 'Utilities hub' }],
    rule: 'UGC buy intent stays on UGC.',
  },
  {
    intent: 'Aim assist / soft aim how-to',
    primaryPath: '/blog/aimbot/',
    primaryLabel: 'Soft aim guide',
    secondary: [
      { path: '/blog/bones/', label: 'Bone priority' },
      { path: '/blog/fov/', label: 'FOV tuning' },
      { path: '/products/hunger-cheats/pro/', label: 'Pro tier' },
    ],
    rule: 'Silent/magic bullet post is noindex support only.',
  },
  {
    intent: 'ESP / wallhack how-to',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP guide',
    secondary: [
      { path: '/blog/loot/', label: 'Loot ESP' },
      { path: '/blog/map-overlay/', label: 'Map overlay' },
      { path: '/products/hunger-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Wallhack keyword post is noindex support; deep setup stays on /blog/esp/.',
  },
  {
    intent: 'Tier comparison / what to buy',
    primaryPath: '/blog/lite-vs-pro/',
    primaryLabel: 'Lite vs Pro',
    secondary: [
      { path: '/products/hunger-cheats/', label: 'Products hub' },
      { path: '/blog/buy-guide/', label: 'Checkout walkthrough' },
    ],
    rule: 'Legacy /elite/ URL redirects or noindexes here.',
  },
  {
    intent: 'Loader status / patch day',
    primaryPath: '/status/',
    primaryLabel: 'Live status',
    secondary: [{ path: '/blog/patch-day/', label: 'Patch-day checklist' }],
    rule: 'Status is the single source of truth after EAC updates.',
  },
  {
    intent: '2D radar / map overlay',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: '2D radar guide',
    secondary: [
      { path: '/blog/esp/', label: 'ESP guide' },
      { path: '/blog/vehicles/', label: 'Vehicle ESP' },
    ],
    rule: 'Map overlay intent stays on map-overlay guide.',
  },
  {
    intent: 'Money glitch / infinite cash',
    primaryPath: '/blog/money/',
    primaryLabel: 'Money glitch truth',
    secondary: [
      { path: '/blog/dupe/', label: 'Dupe myths' },
      { path: '/blog/loot/', label: 'Loot ESP' },
    ],
    rule: 'Economy myths → education; loot ESP is the legit alternative.',
  },
  {
    intent: 'Free cheats / downloads',
    primaryPath: '/blog/free/',
    primaryLabel: 'Free cheats risks',
    secondary: [
      { path: '/blog/are-hunger-cheats-safe/', label: 'Safety guide' },
      { path: '/blog/buy-guide/', label: 'Official checkout' },
    ],
    rule: 'Free-download intent → risk education, then safe checkout path.',
  },
];
/**
 * Unique meta titles & descriptions (≤150 chars) for each blog article.
 * On-page H1 stays `post.title`; meta title can differ for SERP fit.
 */
export interface BlogPostMeta {
  title: string;
  description: string;
}

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  'what-are-hunger-cheats': {
    title: 'What Are Hunger Cheats? ESP & Aimbot for HUNGER',
    description:
      'Plain-English overview of Hunger Cheats on Steam PC—loaders vs trainer myths, Lite ESP vs Pro aimbot, and when each tier makes sense.',
  },
  'hunger-aimbot-esp-explained': {
    title: 'HUNGER Aimbot vs ESP | How Each Module Works',
    description:
      'Compare HUNGER aimbot, player ESP & fight timing tools—FOV cones, smoothing, visibility filters & safe defaults for extractions.',
  },
  'undetected-hunger-cheats': {
    title: 'Undetected Hunger Cheats? Read EAC Status First',
    description:
      'What “undetected” means with Easy Anti-Cheat, why patch days pause loaders, and how hunger-cheats.org status labels map to real risk.',
  },
  'hunger-cheats-ranked-party-queue': {
    title: 'Hunger Cheats for Squads & Party Queue Presets',
    description:
      'Tune ESP distance, aim smoothing & radar for squad extractions vs solo PvP—party filters, callouts & when to tighten overlays.',
  },
  'are-hunger-cheats-safe': {
    title: 'Are Hunger Cheats Safe? Ban Risk Checklist',
    description:
      'EAC bans, player reports & vendor honesty—no “unbannable” hype. Use our buyer checklist before you enable ESP or aimbot on Steam.',
  },
  'cheat-codes': {
    title: 'HUNGER Cheat Codes? Why Console Tricks Fail',
    description:
      'No legit Hunger cheat menu on live servers—why console codes fail online and what private ESP/aimbot loaders actually change.',
  },
  'console-tips': {
    title: 'HUNGER PC Tips vs Third-Party Cheats',
    description:
      'Legit graphics, audio & control tweaks vs Hunger Cheats loaders—what boosts FPS and awareness without breaking Steam rules.',
  },
  'use-codes': {
    title: 'Activate Hunger Cheats After Checkout | Setup',
    description:
      'Portal login, loader order & first extraction test—post-payment setup for HUNGER ESP and aimbot without leaked or cracked builds.',
  },
  features: {
    title: 'HUNGER Cheat Features | Lite vs Pro Modules',
    description:
      'Full module list for Lite ESP and Pro aimbot in plain language—compare tiers before you open partner checkout.',
  },
  'console-cmds': {
    title: 'HUNGER Admin Commands vs Live-Server Cheats',
    description:
      'Admin tools on private hosts ≠ live-match Hunger Cheats—why buyers use external ESP/aimbot loaders on official Steam PC.',
  },
  'lite-vs-pro': {
    title: 'HUNGER Lite vs Pro | ESP Only or Aimbot?',
    description:
      'Awareness-only Lite vs combat Pro in one guide—who should upgrade, typical play styles & links to buy each tier safely.',
  },
  elite: {
    title: 'HUNGER Elite Tier Retired | Use Lite or Pro',
    description:
      'Elite checkout is retired—compare current Lite vs Pro modules, pricing & status on hunger-cheats.org before you buy.',
  },
  aimbot: {
    title: 'HUNGER Aimbot Settings Guide | FOV & Smoothing',
    description:
      'Dial FOV, bone select, smoothing & humanized delay for HUNGER firefights—aim assist that does not snap like a blatant lock.',
  },
  esp: {
    title: 'HUNGER ESP Guide | Players, Infected & Wallhack',
    description:
      'Player and infected ESP, chest loot markers, 2D radar & stream-proof defaults—wallhack awareness for Steam PC extractions.',
  },
  fov: {
    title: 'HUNGER Aim FOV vs Camera FOV | Cheat Tuning',
    description:
      'Targeting FOV is not camera zoom—set aimbot cones, ESP range & minimap radar without tanking FPS in HUNGER matches.',
  },
  skins: {
    title: 'HUNGER Skin Changer Guide | Local Preview Only',
    description:
      'What the skin changer previews on your client vs what other players see live—checkout expectations before you buy unlock tools.',
  },
  'patch-day': {
    title: 'HUNGER Patch Day for Cheat Users | Waitlist',
    description:
      'After HUNGER updates: check status, verify game files, pause injects & read Discord #status—do not blind-launch on EAC patch day.',
  },
  hwid: {
    title: 'HUNGER HWID Ban Guide | Spoofer & Fresh Steam',
    description:
      'Spot hardware ban symptoms, cleanup order, new Steam account timing & when to run HWID spoofer before relaunching HUNGER.',
  },
  'buy-guide': {
    title: 'How to Buy Hunger Cheats Safely | Avoid Scams',
    description:
      'Official checkout, portal delivery, tier pick & first-session test—skip fake APKs, sketch DMs and cracked HUNGER loaders.',
  },
  bones: {
    title: 'HUNGER Aimbot Bones | Head vs Chest Presets',
    description:
      'Pick head or chest profiles by weapon class—visibility checks & PvP presets for HUNGER player and infected engagements.',
  },
  'eac-error': {
    title: 'Fix HUNGER EAC Errors Before Buying Recovery',
    description:
      'Easy Anti-Cheat init failures, driver clashes & Steam verify steps—rule out install issues before HWID spoofer or UGC spend.',
  },
  external: {
    title: 'External HUNGER Loader | How Overlays Work',
    description:
      'Why Hunger Cheats run outside the game process—overlay injection, stream-proof modes & what “external” means at checkout.',
  },
  'stream-proof': {
    title: 'Stream-Proof HUNGER ESP for OBS & Capture Cards',
    description:
      'Hide ESP from OBS, Discord screenshare & capture cards while keeping on-screen visuals—creator-safe overlay toggles.',
  },
  'map-overlay': {
    title: 'HUNGER 2D Radar & Map Overlay Setup',
    description:
      'Minimap radar, distance rings & threat dots—pair loot ESP with on-screen boxes so you track rotates during extractions.',
  },
  loot: {
    title: 'HUNGER Loot ESP | Chests, Crates & Weapons',
    description:
      'See weapons, chests, crates & extraction loot through walls—filter infected zones without cluttering your crosshair on Pro/Lite.',
  },
  vehicles: {
    title: 'HUNGER Vehicle ESP | Escape Routes on Radar',
    description:
      'Companion: cars, bikes & getaway paths on radar—vehicle ESP tags for firefights and loot-run exits (canonical: map/loot guides).',
  },
  cameras: {
    title: 'HUNGER Security Camera ESP | Avoid Blind Spots',
    description:
      'Companion: camera ESP & view cones for city extractions—pair with player ESP; deep setup lives on our map overlay guide.',
  },
  recoil: {
    title: 'HUNGER Recoil Control & Pro Aim Profiles',
    description:
      'Pair no-recoil helpers with aimbot—per-weapon drills, sensitivity pairing & PvP loadout presets for HUNGER shootouts.',
  },
  roles: {
    title: 'HUNGER ESP Filters | Players, Infected & Loot',
    description:
      'Color-code players, infected & loot layers—party checks and target priority for live extractions on Windows Steam PC.',
  },
  money: {
    title: 'HUNGER Money Glitches vs Real Loot ESP',
    description:
      'Companion: why infinite-cash myths fail on live servers & how loot ESP routes farming—ignore scam downloads; read loot guide.',
  },
  dupe: {
    title: 'HUNGER Dupe Rumors | Scams vs Server Checks',
    description:
      'Companion: unverified dupe chatter vs server authority—why buyers should ignore scam posts and use official tiered cheats.',
  },
  free: {
    title: 'Free Hunger Cheats? Malware & Ban Risks',
    description:
      'Why free Hunger cheat downloads ship malware or instant bans—use official checkout, portal loaders & post-patch status checks.',
  },
  steam: {
    title: 'Hunger Cheats on Steam | EAC Launch Checklist',
    description:
      'Launch HUNGER only through Steam, accept Easy Anti-Cheat & meet Windows 10/11 specs—baseline setup before installing cheats.',
  },
  settings: {
    title: 'Best HUNGER Cheat Settings | ESP, Aimbot, Radar',
    description:
      'Starter presets for player ESP, loot ESP, aimbot FOV & radar scale—safe defaults for your first extraction after loader install.',
  },
  'hunger-aimbot-silent-magic-bullet': {
    title: 'HUNGER Silent Aim & Magic Bullet Myths',
    description:
      'What silent aim claims mean in HUNGER—server validation, visible shots & realistic aimbot limits vs impossible bullet hacks.',
  },
  'hunger-loot-aim': {
    title: 'HUNGER Loot ESP + Aimbot Combo for Fast Runs',
    description:
      'Stack loot markers with aimbot for quick bag fills—ranges, infected awareness & squad comms during high-value extractions.',
  },
  'hunger-esp-wallhack': {
    title: 'Buy HUNGER ESP Wallhack | Lite Tier Path',
    description:
      'What Lite ESP shows in loot runs, how checkout works & when to add Pro aimbot—practical wallhack buyer path for HUNGER.',
  },
  'hunger-auto-parry-scripts': {
    title: 'HUNGER Auto-Parry vs Pro Aimbot in Melee',
    description:
      'Melee timing helpers vs ranged aimbot on Pro—what to enable in CQC and when to stay off during heavy EAC monitoring.',
  },
  'hunger-map-modes-pvp': {
    title: 'HUNGER Maps, PvP & ESP Presets by Mode',
    description:
      'City districts, party queue & PvP shootouts need different ESP ranges and aim smoothing—mode-specific HUNGER presets.',
  },
  'hunger-anti-cheat-undetected': {
    title: 'HUNGER EAC & “Undetected” Cheat Labels',
    description:
      'Easy Anti-Cheat plus server checks in HUNGER—realistic cheat ceilings and how hunger-cheats.org updates status after patches.',
  },
  'hunger-cheats-aimbot-esp': {
    title: 'Buy Hunger Cheats: ESP + Aimbot Starter Path',
    description:
      'Featured buyer walkthrough—check live status, pick Lite or Pro, pay on partner checkout & tune presets before public queues.',
  },
  'hunger-accounts': {
    title: 'HUNGER Accounts After Bans | HWID & New Steam',
    description:
      'Hardware vs account bans, fresh Steam IDs, spoofer timing & appeals—rebuild access before you buy Hunger Cheats again.',
  },
};

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}
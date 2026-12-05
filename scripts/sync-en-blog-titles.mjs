import fs from 'node:fs';

const map = {
  'cheat-codes': 'Buy Hunger Cheats vs Console Codes — What Works Online',
  'console-tips': 'Hunger Cheats Setup Tips — From Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Hunger Cheats After Checkout',
  features: 'Hunger Cheats Features — ESP Soft Aim & Utilities',
  'console-cmds': 'HUNGER Private Loader vs Offline Trainers — Buy the Right Tool',
  'lite-vs-pro': 'Buy HUNGER Lite vs Pro Cheats — Which Tier?',
  elite: 'Buy HUNGER Elite Cheats — Full online heists Suite',
  aimbot: 'Buy HUNGER Soft Aim & Aim Assist — Undetected Pro Tools',
  esp: 'Buy HUNGER ESP & Radar Cheats — Undetected Lite Setup',
  fov: 'Buy HUNGER FOV Camera Cheats with ESP Awareness',
  skins: 'Buy HUNGER Unlock All — Skin & Cosmetic Preview Utility',
  'patch-day': 'HUNGER Patch Day Checklist Before You Buy Hacks',
  hwid: 'Buy HUNGER HWID Spoofer After an Game Ban — Reset Guide',
  'buy-guide': 'How to Buy Hunger Cheats in 2026 — Lite Pro Elite',
  bones: 'Buy HUNGER Soft Aim Profiles — Target Select & Weapon loadouts',
  'valve-error': 'Easy Anti-Cheat (EAC) Errors vs Buying HUNGER UGC or HWID Help',
  external: 'Buy External Hunger Cheats — External Loader Delivery',
  'stream-proof': 'Buy Stream-Proof Hunger Cheats for Creators — OBS Safe Overlay',
};

const seoMap = {
  'cheat-codes': 'Buy Hunger Cheats vs Console Codes | Online Guide',
  'console-tips': 'Hunger Cheats Setup Tips | Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Hunger Cheats | Setup',
  features: 'Hunger Cheats Features | ESP Soft Aim',
  'console-cmds': 'HUNGER Private Loader vs Offline Trainers',
  'lite-vs-pro': 'Buy HUNGER Lite vs Pro Cheats | Tier Guide',
  elite: 'Buy HUNGER Elite Cheats | Undetected ranked Suite',
  aimbot: 'Buy HUNGER Soft Aim & Aim Assist | Pro Tier',
  esp: 'Buy HUNGER ESP & Radar Cheats | Lite Setup',
  fov: 'Buy HUNGER FOV Camera Cheats | ESP Awareness',
  skins: 'Buy HUNGER Unlock All | Kit Skin Preview',
  'patch-day': 'HUNGER Patch Day Checklist | Before You Buy',
  hwid: 'Buy HUNGER HWID Spoofer After Ban | Reset Guide',
  'buy-guide': 'How to Buy Hunger Cheats 2026',
  bones: 'Buy HUNGER Soft Aim Profiles | Target Select',
  'valve-error': 'Easy Anti-Cheat (EAC) Errors | HUNGER UGC & HWID Help',
  external: 'Buy External Hunger Cheats | Undetected Loader',
  'stream-proof': 'Buy Stream-Proof Hunger Cheats | OBS Safe',
};

let posts = fs.readFileSync('src/data/blog/posts.ts', 'utf8');
let en = fs.readFileSync('src/i18n/en.ts', 'utf8');

for (const [slug, title] of Object.entries(map)) {
  // posts: title may use " or '; slug may use " or '
  posts = posts.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
  posts = posts.replace(
    new RegExp(`(slug:\\s*["']${slug}["']\\s*,\\s*\\n\\s*seoTitle:\\s*["'])([^"']*)(["'])`),
    `$1${seoMap[slug]}$3`,
  );

  en = en.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
}

fs.writeFileSync('src/data/blog/posts.ts', posts);
fs.writeFileSync('src/i18n/en.ts', en);
console.log('Synced remaining titles/seoTitles');

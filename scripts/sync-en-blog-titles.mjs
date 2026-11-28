import fs from 'node:fs';

const map = {
  'cheat-codes': 'Buy Red Dead Redemption Cheats vs Console Codes — What Works Online',
  'console-tips': 'Red Dead Redemption Cheats Setup Tips — From Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Red Dead Redemption Cheats After Checkout',
  features: 'Red Dead Redemption Cheats Features — ESP Soft Aim & Utilities',
  'console-cmds': 'Red Dead Redemption Private Loader vs Offline Trainers — Buy the Right Tool',
  'lite-vs-pro': 'Buy Red Dead Redemption Lite vs Pro Cheats — Which Tier?',
  elite: 'Buy Red Dead Redemption Elite Cheats — Full Red Dead Online Suite',
  aimbot: 'Buy Red Dead Redemption Soft Aim & Aim Assist — Undetected Pro Tools',
  esp: 'Buy Red Dead Redemption ESP & Radar Cheats — Undetected Lite Setup',
  fov: 'Buy Red Dead Redemption FOV Camera Cheats with ESP Awareness',
  skins: 'Buy Red Dead Redemption Unlock All — Skin & Cosmetic Preview Utility',
  'patch-day': 'Red Dead Redemption Patch Day Checklist Before You Buy Hacks',
  hwid: 'Buy Red Dead Redemption HWID Spoofer After an Game Ban — Reset Guide',
  'buy-guide': 'How to Buy Red Dead Redemption Cheats in 2026 — Lite Pro Elite',
  bones: 'Buy Red Dead Redemption Soft Aim Profiles — Target Select & Weapon loadouts',
  'valve-error': 'Rockstar Anti-Cheat Errors vs Buying Red Dead Redemption UGC or HWID Help',
  external: 'Buy External Red Dead Redemption Cheats — External Loader Delivery',
  'stream-proof': 'Buy Stream-Proof Red Dead Redemption Cheats for Creators — OBS Safe Overlay',
};

const seoMap = {
  'cheat-codes': 'Buy Red Dead Redemption Cheats vs Console Codes | Online Guide',
  'console-tips': 'Red Dead Redemption Cheats Setup Tips | Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Red Dead Redemption Cheats | Setup',
  features: 'Red Dead Redemption Cheats Features | ESP Soft Aim',
  'console-cmds': 'Red Dead Redemption Private Loader vs Offline Trainers',
  'lite-vs-pro': 'Buy Red Dead Redemption Lite vs Pro Cheats | Tier Guide',
  elite: 'Buy Red Dead Redemption Elite Cheats | Undetected ranked Suite',
  aimbot: 'Buy Red Dead Redemption Soft Aim & Aim Assist | Pro Tier',
  esp: 'Buy Red Dead Redemption ESP & Radar Cheats | Lite Setup',
  fov: 'Buy Red Dead Redemption FOV Camera Cheats | ESP Awareness',
  skins: 'Buy Red Dead Redemption Unlock All | Kit Skin Preview',
  'patch-day': 'Red Dead Redemption Patch Day Checklist | Before You Buy',
  hwid: 'Buy Red Dead Redemption HWID Spoofer After Ban | Reset Guide',
  'buy-guide': 'How to Buy Red Dead Redemption Cheats 2026',
  bones: 'Buy Red Dead Redemption Soft Aim Profiles | Target Select',
  'valve-error': 'Rockstar Anti-Cheat Errors | Red Dead Redemption UGC & HWID Help',
  external: 'Buy External Red Dead Redemption Cheats | Undetected Loader',
  'stream-proof': 'Buy Stream-Proof Red Dead Redemption Cheats | OBS Safe',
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

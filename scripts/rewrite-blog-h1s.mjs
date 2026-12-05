import fs from 'node:fs';

const postsPath = 'src/data/blog/posts.ts';
const enPath = 'src/i18n/en.ts';
let text = fs.readFileSync(postsPath, 'utf8');
let en = fs.readFileSync(enPath, 'utf8');

const updates = [
  {
    slug: 'cheat-codes',
    title: 'Buy Hunger Cheats vs Console Codes — What Works Online',
    seoTitle: 'Buy Hunger Cheats vs Console Codes | Online Guide',
  },
  {
    slug: 'console-tips',
    title: 'Hunger Cheats Setup Tips — From Practice to Live PvP',
    seoTitle: 'Hunger Cheats Setup Tips | Practice to Live PvP',
  },
  {
    slug: 'use-codes',
    title: 'How to Buy & Activate Hunger Cheats After Checkout',
    seoTitle: 'How to Buy & Activate Hunger Cheats | Setup',
  },
  {
    slug: 'features',
    title: 'Hunger Cheats Features — ESP Soft Aim & Utilities',
    seoTitle: 'Hunger Cheats Features | ESP Soft Aim',
  },
  {
    slug: 'console-cmds',
    title: 'HUNGER Private Loader vs Offline Trainers — Buy the Right Tool',
    seoTitle: 'HUNGER Private Loader vs Offline Trainers',
  },
  {
    slug: 'lite-vs-pro',
    title: 'Buy HUNGER Lite vs Pro Cheats — Which Tier?',
    seoTitle: 'Buy HUNGER Lite vs Pro Cheats | Tier Guide',
  },
  {
    slug: 'elite',
    title: 'Buy HUNGER Elite Cheats — Full online heists Suite',
    seoTitle: 'Buy HUNGER Elite Cheats | Undetected ranked Suite',
  },
  {
    slug: 'aimbot',
    title: 'Buy HUNGER Soft Aim & Aim Assist — Undetected Pro Tools',
    seoTitle: 'Buy HUNGER Soft Aim & Aim Assist | Pro Tier',
  },
  {
    slug: 'esp',
    title: 'Buy HUNGER ESP & Radar Cheats — Undetected Lite Setup',
    seoTitle: 'Buy HUNGER ESP & Radar Cheats | Lite Setup',
  },
  {
    slug: 'fov',
    title: 'Buy HUNGER FOV Camera Cheats with ESP Awareness',
    seoTitle: 'Buy HUNGER FOV Camera Cheats | ESP Awareness',
  },
  {
    slug: 'skins',
    title: 'Buy HUNGER Unlock All — Skin & Cosmetic Preview Utility',
    seoTitle: 'Buy HUNGER Unlock All | Kit Skin Preview',
  },
  {
    slug: 'patch-day',
    title: 'HUNGER Patch Day Checklist Before You Buy Hacks',
    seoTitle: 'HUNGER Patch Day Checklist | Before You Buy',
  },
  {
    slug: 'hwid',
    title: 'Buy HUNGER HWID Spoofer After an Game Ban — Reset Guide',
    seoTitle: 'Buy HUNGER HWID Spoofer After Ban | Reset Guide',
  },
  {
    slug: 'buy-guide',
    title: 'How to Buy Hunger Cheats in 2026 — Lite Pro Elite',
    seoTitle: 'How to Buy Hunger Cheats 2026',
  },
  {
    slug: 'bones',
    title: 'Buy HUNGER Soft Aim Profiles — Target Select & Weapon loadouts',
    seoTitle: 'Buy HUNGER Soft Aim Profiles | Target Select',
  },
  {
    slug: 'valve-error',
    title: 'Easy Anti-Cheat (EAC) Errors vs Buying HUNGER UGC or HWID Help',
    seoTitle: 'Easy Anti-Cheat (EAC) Errors | HUNGER UGC & HWID Help',
  },
  {
    slug: 'external',
    title: 'Buy External Hunger Cheats — External Loader Delivery',
    seoTitle: 'Buy External Hunger Cheats | Undetected Loader',
  },
  {
    slug: 'stream-proof',
    title: 'Buy Stream-Proof Hunger Cheats for Creators — OBS Safe Overlay',
    seoTitle: 'Buy Stream-Proof Hunger Cheats | OBS Safe',
  },
];

for (const u of updates) {
  const titleBeforeSlug = new RegExp(
    `(title:\\s*")([^"]*)("\\s*,\\s*\\n\\s*slug:\\s*"${u.slug}")`,
  );
  const seoAfterSlug = new RegExp(
    `(slug:\\s*"${u.slug}"\\s*,\\s*\\n\\s*seoTitle:\\s*")([^"]*)(")`,
  );
  const titleBeforeSlugSingle = new RegExp(
    `(title:\\s*')([^']*)('\\s*,\\s*\\n\\s*slug:\\s*'${u.slug}')`,
  );

  if (titleBeforeSlug.test(text)) {
    text = text.replace(titleBeforeSlug, `$1${u.title}$3`);
  } else {
    console.warn('title miss posts', u.slug);
  }

  if (seoAfterSlug.test(text)) {
    text = text.replace(seoAfterSlug, `$1${u.seoTitle}$3`);
  } else {
    console.warn('seo miss posts', u.slug);
  }

  // Sync en.ts blog card titles when slug matches
  if (titleBeforeSlugSingle.test(en)) {
    en = en.replace(titleBeforeSlugSingle, `$1${u.title}$3`);
  }
}

fs.writeFileSync(postsPath, text);
fs.writeFileSync(enPath, en);
console.log('Updated blog H1s in posts.ts and synced en.ts card titles where matched.');

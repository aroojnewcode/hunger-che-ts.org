import fs from 'node:fs';

const postsPath = 'src/data/blog/posts.ts';
const enPath = 'src/i18n/en.ts';
let text = fs.readFileSync(postsPath, 'utf8');
let en = fs.readFileSync(enPath, 'utf8');

const updates = [
  {
    slug: 'cheat-codes',
    title: 'Buy Red Dead Redemption Cheats vs Console Codes — What Works Online',
    seoTitle: 'Buy Red Dead Redemption Cheats vs Console Codes | Online Guide',
  },
  {
    slug: 'console-tips',
    title: 'Red Dead Redemption Cheats Setup Tips — From Practice to Live PvP',
    seoTitle: 'Red Dead Redemption Cheats Setup Tips | Practice to Live PvP',
  },
  {
    slug: 'use-codes',
    title: 'How to Buy & Activate Red Dead Redemption Cheats After Checkout',
    seoTitle: 'How to Buy & Activate Red Dead Redemption Cheats | Setup',
  },
  {
    slug: 'features',
    title: 'Red Dead Redemption Cheats Features — ESP Soft Aim & Utilities',
    seoTitle: 'Red Dead Redemption Cheats Features | ESP Soft Aim',
  },
  {
    slug: 'console-cmds',
    title: 'Red Dead Redemption Private Loader vs Offline Trainers — Buy the Right Tool',
    seoTitle: 'Red Dead Redemption Private Loader vs Offline Trainers',
  },
  {
    slug: 'lite-vs-pro',
    title: 'Buy Red Dead Redemption Lite vs Pro Cheats — Which Tier?',
    seoTitle: 'Buy Red Dead Redemption Lite vs Pro Cheats | Tier Guide',
  },
  {
    slug: 'elite',
    title: 'Buy Red Dead Redemption Elite Cheats — Full Red Dead Online Suite',
    seoTitle: 'Buy Red Dead Redemption Elite Cheats | Undetected ranked Suite',
  },
  {
    slug: 'aimbot',
    title: 'Buy Red Dead Redemption Soft Aim & Aim Assist — Undetected Pro Tools',
    seoTitle: 'Buy Red Dead Redemption Soft Aim & Aim Assist | Pro Tier',
  },
  {
    slug: 'esp',
    title: 'Buy Red Dead Redemption ESP & Radar Cheats — Undetected Lite Setup',
    seoTitle: 'Buy Red Dead Redemption ESP & Radar Cheats | Lite Setup',
  },
  {
    slug: 'fov',
    title: 'Buy Red Dead Redemption FOV Camera Cheats with ESP Awareness',
    seoTitle: 'Buy Red Dead Redemption FOV Camera Cheats | ESP Awareness',
  },
  {
    slug: 'skins',
    title: 'Buy Red Dead Redemption Unlock All — Skin & Cosmetic Preview Utility',
    seoTitle: 'Buy Red Dead Redemption Unlock All | Kit Skin Preview',
  },
  {
    slug: 'patch-day',
    title: 'Red Dead Redemption Patch Day Checklist Before You Buy Hacks',
    seoTitle: 'Red Dead Redemption Patch Day Checklist | Before You Buy',
  },
  {
    slug: 'hwid',
    title: 'Buy Red Dead Redemption HWID Spoofer After an Game Ban — Reset Guide',
    seoTitle: 'Buy Red Dead Redemption HWID Spoofer After Ban | Reset Guide',
  },
  {
    slug: 'buy-guide',
    title: 'How to Buy Red Dead Redemption Cheats in 2026 — Lite Pro Elite',
    seoTitle: 'How to Buy Red Dead Redemption Cheats 2026',
  },
  {
    slug: 'bones',
    title: 'Buy Red Dead Redemption Soft Aim Profiles — Target Select & Weapon loadouts',
    seoTitle: 'Buy Red Dead Redemption Soft Aim Profiles | Target Select',
  },
  {
    slug: 'valve-error',
    title: 'Rockstar Anti-Cheat Errors vs Buying Red Dead Redemption UGC or HWID Help',
    seoTitle: 'Rockstar Anti-Cheat Errors | Red Dead Redemption UGC & HWID Help',
  },
  {
    slug: 'external',
    title: 'Buy External Red Dead Redemption Cheats — External Loader Delivery',
    seoTitle: 'Buy External Red Dead Redemption Cheats | Undetected Loader',
  },
  {
    slug: 'stream-proof',
    title: 'Buy Stream-Proof Red Dead Redemption Cheats for Creators — OBS Safe Overlay',
    seoTitle: 'Buy Stream-Proof Red Dead Redemption Cheats | OBS Safe',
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

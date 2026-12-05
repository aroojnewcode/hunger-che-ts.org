/**
 * Soften AI-heavy phrasing site-wide (strings only — skips import paths).
 * Run: node scripts/humanize-voice.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const targets = [
  'src/i18n/en.ts',
  'src/data/faq.ts',
  'src/data/forum.ts',
  'src/data/products.ts',
  'src/data/reviews.ts',
  'src/data/blog/posts.ts',
  'src/data/blog/keyword-posts.ts',
  'src/data/blog/feature-guide-posts.ts',
  'src/data/blog/context-notes.ts',
  'src/config/pageSeo.ts',
  'src/config/blogPostMeta.ts',
  'src/config/forumPostMeta.ts',
  'src/data/tierCompare.ts',
  'src/pages/products/hunger-cheats/utilities.astro',
  'public/llms.txt',
];

const rules = [
  [/secure checkout/gi, 'checkout'],
  [/secure keys/gi, 'keys'],
  [/High-intent/gi, 'Practical'],
  [/high-intent/gi, 'practical'],
  [/This guide walks/gi, "Here's how"],
  [/This article walks/gi, "Here's"],
  [/comprehensive/gi, 'full'],
  [/robust/gi, 'solid'],
  [/leverage/gi, 'use'],
  [/utilize/gi, 'use'],
  [/Utilize/g, 'Use'],
  [/Additionally,/g, 'Also,'],
  [/Furthermore,/g, 'Plus,'],
  [/In conclusion,/gi, ''],
  [/It is important to note that/gi, ''],
  [/ensure you/gi, 'make sure you'],
  [/facilitate/gi, 'help'],
  [/in order to/gi, 'to'],
  [/prior to/gi, 'before'],
  [/subsequently/gi, 'then'],
  [/with respect to/gi, 'for'],
  [/a wide range of/gi, 'lots of'],
  [/at this point in time/gi, 'now'],
  [/whether or not/gi, 'whether'],
  [/due to the fact that/gi, 'because'],
  [/in the event that/gi, 'if'],
  [/for the purpose of/gi, 'to'],
  [/in today's landscape/gi, 'right now'],
  [/game-changing/gi, 'useful'],
  [/cutting-edge/gi, 'current'],
  [/state-of-the-art/gi, 'up to date'],
  [/seamlessly/gi, ''],
  [/effortlessly/gi, ''],
  [/holistic/gi, 'full'],
  [/paramount/gi, 'important'],
  [/myriad/gi, 'many'],
  [/plethora/gi, 'plenty of'],
  [/navigate/gi, 'get through'],
  [/delve/gi, 'dig'],
  [/unlock the full potential/gi, 'get more out'],
  [/take control of HUNGER's extraction world/gi, 'HUNGER is nasty enough on its own'],
  [/Take control of HUNGER's extraction world/gi, 'HUNGER is nasty enough on its own'],
  [/Take control of HUNGER’s extraction world/gi, 'HUNGER is nasty enough on its own'],
  [/configurable aimbot, skeleton and box ESP, infected detection, loot and object highlights, plus weapon and movement modifiers in one menu/gi, 'aimbot, player ESP, infected and loot reads, and the usual weapon tweaks—all in one menu'],
  [/Verify live status after game updates/gi, 'Check status after patches'],
  [/verify live status after game updates/gi, 'check status after patches'],
  [/then choose a 1-day, 7-day, or 30-day license/gi, 'then grab the license length you want'],
  [/heists and cop chases/gi, 'extraction and PvP'],
  [/online heists/gi, 'online runs'],
  [/robber runs/gi, 'PvP'],
  [/cop chases/gi, 'firefights'],
  [/Looty Bay/gi, 'loot runs'],
  [/lawmen/gi, 'threats'],
  [/gang tags/gi, 'name tags'],
  [/posse/gi, 'squad'],
  [/Posse/gi, 'Squad'],
  [/free roam/gi, 'open map'],
  [/map overlay/gi, 'loot ESP'],
  [/Map overlay/gi, 'Loot ESP'],
  [/loot radar/gi, 'loot ESP'],
  [/soft aim/gi, 'aimbot'],
  [/Soft aim/gi, 'Aimbot'],
  [/Soft Aim/gi, 'Aimbot'],
  [/aim assist/gi, 'aimbot help'],
  [/Aim assist/gi, 'Aimbot help'],
  [/Get your Hunger Cheats running in under six minutes/gi, 'Set up in a few minutes'],
  [/From zero to dominant/gi, 'Quick start'],
  [/guided setup that respects your time/gi, 'straightforward setup'],
  [/Check out securely/gi, 'Pay at checkout'],
  [/instantly, no waiting on manual approvals/gi, 'right away'],
  [/encrypted loader/gi, 'loader'],
  [/controlled, quiet edge/gi, 'edge you actually control'],
  [/why people stick with us/gi, 'why buyers stay'],
  [/typical provider/gi, 'random reseller'],
  [/without unbannable claims/gi, 'no “undetected forever” BS'],
  [/Primary guide:/g, 'Main guide:'],
  [/Hunger Cheats Editorial/g, 'Editorial team'],
  [/written for Windows Steam buyers/gi, 'for Steam on Windows'],
  [/Verified-style buyer notes/gi, 'Buyer notes'],
  [/Community Q&A/gi, 'Q&A'],
  [/skin changer, HWID spoofer & UGC/gi, 'HWID spoofer'],
  [/skin changer, HWID spoofer and UGC/gi, 'HWID spoofer'],
  [/UGC recovery/gi, 'account stuff'],
  [/ & UGC/g, ''],
  [/, UGC/g, ''],
  [/buy secure keys/gi, 'buy keys'],
  [/HUNGER Lite Hacks, ESP & Map Overlay/g, 'HUNGER Lite ESP'],
  [/HUNGER Pro Hacks, Soft Aim & ESP/g, 'HUNGER Pro aimbot + ESP'],
  [/  +/g, ' '],
  [/ ,/g, ','],
  [/, ,/g, ', '],
];

let touched = 0;
for (const rel of targets) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  for (const [re, rep] of rules) {
    text = text.replace(re, rep);
  }
  if (text !== before) {
    fs.writeFileSync(file, text);
    touched++;
    console.log('humanized:', rel);
  }
}
console.log(`Done. Updated ${touched} files.`);
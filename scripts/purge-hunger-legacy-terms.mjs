/**
 * Replace Rob Run / RDR-era vocabulary with HUNGER (Steam, EAC, extraction) copy.
 * Skips URL paths, slugs, and image filenames.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const targets = [
  'src/i18n/en.ts',
  'src/data/faq.ts',
  'src/data/forum.ts',
  'src/data/reviews.ts',
  'src/data/products.ts',
  'src/data/blog/posts.ts',
  'src/data/blog/keyword-posts.ts',
  'src/data/blog/feature-guide-posts.ts',
  'src/data/blog/context-notes.ts',
  'src/config/blogPostMeta.ts',
  'src/config/forumPostMeta.ts',
  'src/pages/status/index.astro',
  'src/data/tierCompare.ts',
];

/** Apply in order (longer phrases first). */
const rules = [
  [/Kefir's PC build/gi, 'the Steam PC client'],
  [/Kefir patch days?/gi, 'HUNGER patch days'],
  [/Kefir updates?/gi, 'HUNGER updates'],
  [/Kefir ToS/gi, 'Steam Terms of Service'],
  [/after Kefir/gi, 'after GOOD FUN CORPORATION'],
  [/Kefir/gi, 'GOOD FUN CORPORATION'],
  [/Story vs online runs/gi, 'Solo vs online extractions'],
  [/Story and online runs/gi, 'Solo and online extractions'],
  [/online runs open city/gi, 'online extractions in open districts'],
  [/online runs PvP/gi, 'live extraction PvP'],
  [/online runs almost every night/gi, 'live extraction queues almost every night'],
  [/online runs became/gi, 'live runs became'],
  [/online runs is why/gi, 'live extractions are why'],
  [/online runs session/gi, 'live extraction session'],
  [/online runs felt/gi, 'live runs felt'],
  [/online runs players/gi, 'online players'],
  [/online runs presets/gi, 'online presets'],
  [/online runs gets/gi, 'online play gets'],
  [/online runs/gi, 'live extractions'],
  [/Online runs/gi, 'Live extractions'],
  [/heists, PvP & PvP/gi, 'extractions and PvP'],
  [/heists PvP/gi, 'extraction PvP'],
  [/squad heists/gi, 'squad extractions'],
  [/for heists/gi, 'for extractions'],
  [/heist boss/gi, 'extraction gate'],
  [/heist crew/gi, 'enemy squad'],
  [/heist exits/gi, 'extraction routes'],
  [/heist finales/gi, 'extraction zones'],
  [/\bheists\b/gi, 'extractions'],
  [/\bheist\b/gi, 'extraction'],
  [/Hunger Cheats for RDO/gi, 'Hunger Cheats for online extractions'],
  [/\bRDO\b/g, 'online extraction'],
  [/robber name tags/gi, 'player name tags'],
  [/robber crew/gi, 'hostile squad'],
  [/robber runs/gi, 'PvP fights'],
  [/cop-vs-robber/gi, 'PvP'],
  [/cop \/ robber/gi, 'player / infected'],
  [/cops and hostile/gi, 'infected and hostile'],
  [/\bcops\b/gi, 'threats'],
  [/open city/gi, 'open districts'],
  [/free roam/gi, 'open map'],
  [/Looty Bay/gi, 'loot routes'],
  [/lawmen/gi, 'infected'],
  [/gang tags/gi, 'name tags'],
  [/aimbot \/ aimbot/gi, 'aimbot'],
  [/aimbot and aimbot/gi, 'aimbot'],
  [/Aimbot and aimbot/gi, 'Aimbot'],
  [/aimbot help \/ aimbot/gi, 'aimbot'],
  [/PvP & PvP/gi, 'PvP'],
  [/PvP and PvP/gi, 'PvP'],
  [/Editorial team team/gi, 'Editorial team'],
  [/online runs open city/gi, 'online extractions in open districts'],
  [/online runs, then open/gi, 'live sessions, then open'],
  [/online runs gets/gi, 'online play gets'],
  [/for heists, PvP/gi, 'for extractions and PvP'],
  [/Hunger Cheats for heists/gi, 'Hunger Cheats for extractions'],
  [/cop vs robber/gi, 'PvP'],
  [/cop and robber/gi, 'player and infected'],
  [/masked robber/gi, 'hostile player'],
  [/masked robbers/gi, 'hostile players'],
  [/police players/gi, 'other players'],
  [/robber getaways/gi, 'player rotates'],
  [/cop tracking/gi, 'threat tracking'],
  [/cop awareness/gi, 'infected awareness'],
  [/robber vs cop/gi, 'PvP'],
  [/cop \/ robber/gi, 'player / infected'],
  [/Player, cop & loot/gi, 'Player, infected & loot'],
  [/cop & loot/gi, 'infected & loot'],
  [/cop colors/gi, 'role colors'],
  [/cop in the/gi, 'threat in the'],
  [/ is a cop /gi, ' is hostile '],
  [/ robber /gi, ' player '],
  [/ robbers /gi, ' players '],
  [/robberies/gi, 'extractions'],
  [/loot runs robberies/gi, 'loot routes'],
  [/city heists/gi, 'extraction zones'],
  [/public heists/gi, 'public extractions'],
  [/first heist/gi, 'first extraction'],
  [/online heists/gi, 'online extractions'],
  [/Story, online heists/gi, 'Solo and online extractions'],
  [/Kefir \+ EAC/gi, 'EAC'],
  [/what Kefir blocks/gi, 'what server checks block'],
  [/After Kefir/gi, 'After HUNGER'],
  [/HUNGER aimbot & Aimbot/gi, 'HUNGER Aimbot'],
  [/aimbot & Aimbot/gi, 'Aimbot'],
];

function shouldSkipLine(line) {
  const t = line.trim();
  if (/^\s*slug:\s*["']/.test(t)) return true;
  if (/^\s*supportOf:\s*["']/.test(t)) return true;
  if (/hunger-gameplay-extraction|heist\.webp|ranked-party/.test(line)) return true;
  return false;
}

function transformFile(rel) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) return false;
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let changed = false;
  const out = lines.map((line) => {
    if (shouldSkipLine(line)) return line;
    let next = line;
    for (const [re, rep] of rules) {
      next = next.replace(re, rep);
    }
    if (next !== line) changed = true;
    return next;
  });
  if (changed) {
    fs.writeFileSync(file, out.join('\n'), 'utf8');
    console.log('purged:', rel);
  }
  return changed;
}

let n = 0;
for (const rel of targets) {
  if (transformFile(rel)) n++;
}
console.log(`Done. Updated ${n} files.`);
/**
 * Research & long-tail terms for planning, meta helpers, and llms.txt.
 * Do not paste this list into body copy — use one primary phrase per page (title/H1/lead).
 */
export const HUNGER_SEO_KEYWORDS = [
  'hunger cheats',
  'HUNGER cheats',
  'HUNGER cheat',
  'buy HUNGER cheats',
  'HUNGER aimbot',
  'HUNGER bullet prediction',
  'HUNGER triggerbot',
  'HUNGER no recoil',
  'HUNGER no spread',
  'HUNGER esp',
  'HUNGER wallhack',
  'HUNGER player esp',
  'HUNGER infected esp',
  'HUNGER loot esp',
  'HUNGER chest esp',
  'HUNGER crate esp',
  'HUNGER extraction esp',
  'HUNGER skeleton esp',
  'HUNGER box esp',
  'HUNGER 2d radar',
  'HUNGER radar hack',
  'HUNGER steam cheats',
  'HUNGER pc cheats',
  'HUNGER mod menu',
  'HUNGER private menu',
  'HUNGER external cheat',
  'HUNGER stream proof',
  'HUNGER streamproof menu',
  'HUNGER fullbright',
  'HUNGER infinite stamina',
  'HUNGER hwid spoofer',
  'HUNGER eac',
  'HUNGER easy anti-cheat',
  'HUNGER patch day',
  'HUNGER loader status',
  'HUNGER cheat status',
  'lite vs pro HUNGER',
  'HUNGER monthly license',
  'HUNGER lifetime cheat',
  'HUNGER undetected status',
  'how to buy HUNGER cheats',
  'HUNGER weapon mods',
  'HUNGER cloud dma',
  'HUNGER skin changer',
] as const;

/** Default meta tag when a page has no dedicated keyword set. */
export const HUNGER_SEO_KEYWORDS_META = [
  'Hunger Cheats',
  'HUNGER aimbot',
  'HUNGER ESP',
  'infected ESP',
  'loader status',
  'HWID spoofer',
].join(', ');

/** @deprecated Use HUNGER_SEO_KEYWORDS */
export const ROBRUN_SEO_KEYWORDS = HUNGER_SEO_KEYWORDS;
/** @deprecated Use HUNGER_SEO_KEYWORDS_META */
export const ROBRUN_SEO_KEYWORDS_META = HUNGER_SEO_KEYWORDS_META;
export const RDR_SEO_KEYWORDS = HUNGER_SEO_KEYWORDS;
export const RDR_SEO_KEYWORDS_META = HUNGER_SEO_KEYWORDS_META;

export { getMetaKeywordsForPath, PAGE_META_KEYWORDS, HUNGER_SEO_INTENTS } from './hungerSeoIntents';
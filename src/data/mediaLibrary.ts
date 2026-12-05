/** Approved HUNGER screenshots — Supabase import (hunger media library). */
export const mediaLibrary = [
  {
    "id": "hunger-cheats-showcase",
    "hero": true,
    "src": "/images/blog/hunger-cheats-showcase.webp",
    "alt": "Hunger Cheats full menu — ESP, loot search, and aimbot settings on HUNGER Steam PC",
    "caption": "Full toolkit",
    "captionDesc": "ESP, aimbot and search in one menu"
  },
  {
    "id": "hunger-police-garage",
    "hero": true,
    "src": "/images/blog/hunger-police-garage.webp",
    "alt": "HUNGER gameplay with player ESP overlays during an indoor encounter",
    "caption": "Indoor PvP",
    "captionDesc": "Player ESP in a close fight"
  },
  {
    "id": "hunger-gameplay-hook",
    "hero": true,
    "src": "/images/blog/hunger-gameplay-hook.webp",
    "alt": "Hunger Cheats in match — ESP and gameplay modifiers active",
    "caption": "Live match",
    "captionDesc": "Overlay during extraction gameplay"
  },
  {
    "id": "hunger-gameplay-extraction",
    "hero": true,
    "src": "/images/blog/hunger-gameplay-extraction.webp",
    "alt": "HUNGER cheat interface showing ESP tabs and aimbot configuration",
    "caption": "Menu overview",
    "captionDesc": "ESP categories and combat settings"
  },
  {
    "id": "hunger-gameplay-pvp",
    "hero": true,
    "src": "/images/blog/hunger-gameplay-pvp.webp",
    "alt": "Hunger Cheats aimbot and ESP options for HUNGER on Windows",
    "caption": "Aimbot setup",
    "captionDesc": "Targeting, FOV and smoothing controls"
  },
  {
    "id": "hunger-gameplay-rob2",
    "hero": true,
    "src": "/images/blog/hunger-gameplay-rob2.webp",
    "alt": "HUNGER world view with Hunger Cheats visual ESP enabled",
    "caption": "World ESP",
    "captionDesc": "Environmental and player awareness"
  },
  {
    "id": "hunger-skin-changer",
    "hero": true,
    "src": "/images/blog/hunger-skin-changer.webp",
    "alt": "Hunger Cheats software interface — themes, scaling and profile settings",
    "caption": "Interface",
    "captionDesc": "Menu customization and configs"
  }
] as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) {
    throw new Error(`Unknown media id: ${id}`);
  }
  return hit;
}

/** Hero carousel — skip marketing showcase still; first gameplay frame leads. */
export const heroMediaLibrary = mediaLibrary.filter((m) => m.hero).slice(1);
export const blogMediaLibrary = mediaLibrary;

/** Rotate blog/product cover images across the approved set. */
export function mediaForIndex(index: number): MediaAsset {
  return mediaLibrary[Math.abs(index) % mediaLibrary.length];
}

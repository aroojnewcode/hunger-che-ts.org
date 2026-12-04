/** Approved ROB RUN screenshots — one WebP set under /images/blog/ (no duplicate /images/hero/). */
export const mediaLibrary = [
  {
    id: "robrun-cheats-showcase",
    hero: true,
    src: "/images/blog/robrun-cheats-showcase.webp",
    alt: "Best ROB RUN cheats showcase — ESP and soft aim on Steam PC in 2026",
    caption: "2026 showcase",
    captionDesc: "Live ESP, aim assist and loader UI",
  },
  {
    id: "robrun-police-garage",
    hero: true,
    src: "/images/blog/robrun-police-garage.webp",
    alt: "ROB RUN underground police garage shootout with cheat overlays",
    caption: "Cop garage fight",
    captionDesc: "Heist pressure in a tight garage",
  },
  {
    id: "robrun-gameplay-hook",
    hero: true,
    src: "/images/blog/robrun-gameplay-hook.webp",
    alt: "ROB RUN cheats gameplay clip — ESP and aim assist in action",
    caption: "Gameplay clip",
    captionDesc: "ESP and aim in a live match",
  },
  {
    id: "robrun-gameplay-heist",
    hero: true,
    src: "/images/blog/robrun-gameplay-heist.webp",
    alt: "ROB RUN heist gameplay with player ESP and soft aim enabled",
    caption: "Heist run",
    captionDesc: "Radar and soft aim during a job",
  },
  {
    id: "robrun-gameplay-pvp",
    hero: true,
    src: "/images/blog/robrun-gameplay-pvp.webp",
    alt: "ROB RUN PvP firefight with ESP boxes and distance tags",
    caption: "PvP fight",
    captionDesc: "Player ESP in a squad clash",
  },
  {
    id: "robrun-gameplay-rob2",
    hero: true,
    src: "/images/blog/robrun-gameplay-rob2.webp",
    alt: "ROB RUN robber vs cop chase with cheat overlay",
    caption: "Getaway",
    captionDesc: "Cops, loot routes and pressure",
  },
  {
    id: "robrun-skin-changer",
    hero: true,
    src: "/images/blog/robrun-skin-changer.webp",
    alt: "ROB RUN skin changer interface — preview cosmetics on Steam PC",
    caption: "Skin changer",
    captionDesc: "Preview outfits before you commit",
  },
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
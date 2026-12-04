import { mediaLibrary, mediaById, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — only approved 2026 Supabase ROB RUN captures (no legacy RDR stills). */
export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById('robrun-cheats-showcase')),
  vehicleEsp: fromMedia(mediaById('robrun-skin-changer')),
  combatOverlay: fromMedia(mediaById('robrun-police-garage')),
  aimbotFov: fromMedia(mediaById('robrun-gameplay-heist')),
  airEsp: fromMedia(mediaById('robrun-gameplay-pvp')),
  groundEsp: fromMedia(mediaById('robrun-gameplay-rob2')),
  mapOverlayIcon: fromMedia(mediaById('robrun-gameplay-hook')),
  hackResults: fromMedia(mediaById('robrun-gameplay-pvp')),
  menuVisuals: fromMedia(mediaById('robrun-cheats-showcase')),
  menuWorld: fromMedia(mediaById('robrun-gameplay-heist')),
  menuAimbot: fromMedia(mediaById('robrun-gameplay-hook')),
  menuMisc: fromMedia(mediaById('robrun-police-garage')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = mediaLibrary.filter((m) => m.hero).map((m) => m.src);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  mediaLibrary.map((m) => [m.src, m.alt]),
);
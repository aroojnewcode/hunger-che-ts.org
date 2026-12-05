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

/** Product galleries — only approved 2026 Supabase HUNGER captures (no legacy RDR stills). */
export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById('hunger-cheats-showcase')),
  vehicleEsp: fromMedia(mediaById('hunger-skin-changer')),
  combatOverlay: fromMedia(mediaById('hunger-police-garage')),
  aimbotFov: fromMedia(mediaById('hunger-gameplay-extraction')),
  airEsp: fromMedia(mediaById('hunger-gameplay-pvp')),
  groundEsp: fromMedia(mediaById('hunger-gameplay-rob2')),
  mapOverlayIcon: fromMedia(mediaById('hunger-gameplay-hook')),
  hackResults: fromMedia(mediaById('hunger-gameplay-pvp')),
  menuVisuals: fromMedia(mediaById('hunger-cheats-showcase')),
  menuWorld: fromMedia(mediaById('hunger-gameplay-extraction')),
  menuAimbot: fromMedia(mediaById('hunger-gameplay-hook')),
  menuMisc: fromMedia(mediaById('hunger-police-garage')),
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
/**
 * Live product status — operators flip levels after loader checks.
 * Build date refreshes on each deploy; the status page also shows client "checked just now".
 */

export type StatusLevel = 'online' | 'updating' | 'offline';

export interface StatusProductLine {
  id: string;
  name: string;
  status: StatusLevel;
  detail: string;
  href: string;
}

export const STATUS_LABEL: Record<StatusLevel, string> = {
  online: 'Online',
  updating: 'Updating',
  offline: 'Offline',
};

/** Overall store health shown on /status/ and the hero pill when online. */
export const LIVE_STATUS_OVERALL: StatusLevel = 'online';

export const LIVE_STATUS_HEADLINE =
  'Loader and portal are online for the current Steam HUNGER build.';

export const LIVE_STATUS_PRODUCTS: StatusProductLine[] = [
  {
    id: 'lite',
    name: 'HUNGER Lite',
    status: 'online',
    detail: 'Player, infected & loot ESP',
    href: '/products/hunger-cheats/lite/',
  },
  {
    id: 'pro',
    name: 'HUNGER Pro',
    status: 'online',
    detail: 'Aimbot + full Lite stack',
    href: '/products/hunger-cheats/pro/',
  },
  {
    id: 'hwid',
    name: 'HWID Spoofer',
    status: 'online',
    detail: 'Spoof workflow + portal guide',
    href: '/products/hunger-cheats/hwid-spoofer/',
  },
];

/** Blog editorial freshness — bump when guides are re-checked. */
export const STATUS_VERIFIED_ISO = '2026-11-11';

/** Shown as “published” stamp on the status page (updates each build). */
export function getStatusBuildStamp(): string {
  const now = new Date();
  return now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
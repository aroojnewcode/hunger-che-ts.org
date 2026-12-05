/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Admin Commands on Official HUNGER Servers?',
    description:
      'Thread on whether admin-style commands work on live GOOD FUN servers vs private practice—and where to start with legit ESP setup.',
  },
  'practice-console': {
    title: 'Forum: HUNGER Offline Practice vs Live Cheats',
    description:
      'Using practice tools safely—how readers split offline drills from paid ESP loaders before real extraction sessions on Steam.',
  },
  'aim-drill-safe': {
    title: 'Forum: Subtle HUNGER Aimbot Drills in PvP',
    description:
      'Community tips on smoothing, FOV & shot pacing so Pro aim assist stays low-profile during HUNGER firefights and reports.',
  },
  'after-patch': {
    title: 'Forum: Post-Patch Checklist for Hunger Cheats',
    description:
      'After HUNGER updates: status banner, loader version, EAC errors & when to wait—do not inject blind on fresh Easy Anti-Cheat builds.',
  },
  'lite-or-pro': {
    title: 'Forum: Lite or Pro for First-Time HUNGER Buyers?',
    description:
      'ESP-only Lite vs Pro aimbot debate—thread summary links to tier comparison, pricing sense & the Pro upgrade path.',
  },
  'aim-drill-host': {
    title: 'Forum: Private Aim Drills Before Live Aimbot',
    description:
      'Host low-pressure aim practice before enabling full HUNGER aimbot presets on public loot runs and ranked-style queues.',
  },
  'esp-include': {
    title: 'Forum: What HUNGER Lite Player ESP Includes',
    description:
      'Boxes, roles, distance & health readouts—what Lite ESP shows in extractions and which combat modules stay on Pro only.',
  },
  'esp-setup': {
    title: 'Forum: First HUNGER ESP Overlay Setup Steps',
    description:
      'New-buyer walkthrough: loader order, opacity, distance caps & party filters before your first hostile player extraction.',
  },
  'fov-settings': {
    title: 'Forum: Comfortable Aim FOV for HUNGER Aimbot',
    description:
      'Aimbot cone sizes that avoid unnatural snaps—pair targeting FOV with in-game sensitivity for smoother HUNGER tracking.',
  },
  'aim-smooth': {
    title: 'Forum: HUNGER Aimbot Smoothing Explained',
    description:
      'What smoothing sliders do—delay, humanization & cutting obvious lock-on during HUNGER PvP with Pro combat modules.',
  },
  'shot-timing-drill': {
    title: 'Forum: Shot Timing Drills in Party Queue',
    description:
      'Practice timing helpers without ruining squad play—profiles for party queue while you test Pro assist features responsibly.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro—When to Upgrade Tiers',
    description:
      'Loot ESP, camera overlays, radar & skin tools—community weighs awareness Lite vs full Pro aimbot for daily HUNGER play.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro Explained in Plain Terms',
    description:
      'Short tier thread: ESP-only vs aimbot help, monthly vs lifetime sense & when HWID utilities beat upgrading combat tier.',
  },
  'skin-info': {
    title: 'Forum: HUNGER Skin Changer—What You Actually Get',
    description:
      'Client preview vs in-match cosmetics—how skin unlock checkout ties to Pro bundles and the standalone unlock-all product.',
  },
  'eac-init': {
    title: 'Forum: EAC Failed to Initialize—Ban or Install?',
    description:
      'Easy Anti-Cheat startup errors, antivirus blocks & verify-files—rule out install issues before assuming a HUNGER hardware ban.',
  },
  'ext-loader': {
    title: 'Forum: What Is an External HUNGER Loader?',
    description:
      'External process architecture, overlay safety & why loaders rev after GOOD FUN patches—education thread for new buyers.',
  },
  'stream-check': {
    title: 'Forum: Hide HUNGER ESP from OBS Recordings',
    description:
      'Stream-proof mode tests for OBS, Discord screenshare & capture cards—confirm ESP stays off recordings during extractions.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban—New Account or Spoofer First?',
    description:
      'Hardware flag symptoms, spoofer cleanup order & when HUNGER buyers should open HWID support tickets before rebuying keys.',
  },
  'pre-install': {
    title: 'Forum: Read Before Installing Hunger Cheats',
    description:
      'Pre-install checklist: live status, tier choice, EAC acceptance, Discord support & avoiding third-party loader download links.',
  },
  'choose-tier': {
    title: 'Forum: Which HUNGER Cheat Tier Should I Buy?',
    description:
      'Community tier advice for ESP-only Lite or combat Pro—links to the products hub and live status before partner checkout.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  return FORUM_POST_META[slug];
}
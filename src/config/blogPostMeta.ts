/** * Unique meta titles & descriptions (≤150 chars) for each blog article. * On-page H1 stays `post.title`; meta title can differ for SERP fit. */ export interface BlogPostMeta {
  title: string;
  description: string;
}
export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  "what-are-rob-run-cheats": {
    title: "What Are ROB RUN Cheats? ESP & Aimbot Explained",
    description:
      "What ROB RUN cheats actually are on Steam PC, how loaders differ from trainer codes, and when Lite or Pro fits your play style.",
  },
  "rob-run-aimbot-esp-explained": {
    title: "ROB RUN Soft Aim vs ESP | Settings Guide",
    description:
      "How ROB RUN aimbot, player ESP & timing helpers differ, FOV, smoothing & visibility filters for heists and cop-vs-robber fights.",
  },
  "undetected-rob-run-cheats": {
    title: "Undetected ROB RUN Cheats? EAC & Status Labels",
    description:
      "What “undetected” means with Easy Anti-Cheat kernel protection, patch-day pauses, status banners & realistic ban risk in ROB RUN.",
  },
  "rob-run-cheats-ranked-party-queue": {
    title: "ROB RUN Cheats for Heists & Party Play",
    description:
      "Preset ESP distance, aim smoothing & radar for squad heists vs solo robber runs, modes, party play & when to tighten overlays.",
  },
  "are-rob-run-cheats-safe": {
    title: "Are ROB RUN Cheats Safe? Ban Risk Before You Buy",
    description:
      "EAC permanent bans, player reports & what getrobruncheats.net status labels mean, no “unbannable” claims, honest buyer checklist.",
  },
  "cheat-codes": {
    title: "ROB RUN Cheat Codes? Why Console Tricks Fail Online",
    description:
      "No official ROB RUN cheat menu on live servers, why console codes fail online and what private ESP/aimbot loaders actually change.",
  },
  "console-tips": {
    title: "ROB RUN Console Tips vs Real Hacks on Steam",
    description:
      "Legit graphics & control tips vs third-party ROB RUN hacks, what helps FPS and awareness without violating Kefir ToS on PC.",
  },
  "use-codes": {
    title: "Activate ROB RUN Cheats After Checkout",
    description:
      "Portal login, loader order, first heist test & preset saves, post-payment setup for ROB RUN ESP and soft aim without leaked builds.",
  },
  features: {
    title: "ROB RUN Cheat Features by Lite & Pro",
    description:
      "Compare Lite ESP and Pro soft aim before checkout—module list for each tier in plain language.",
  },
  "console-cmds": {
    title: "ROB RUN Admin Commands vs Paid Cheats",
    description:
      "Admin tools on private hosts do not equal live-match ROB RUN hacks, why buyers choose external ESP/aimbot loaders on Steam PC.",
  },
  "lite-vs-pro": {
    title: "ROB RUN Lite vs Pro | ESP or Soft Aim?",
    description:
      "Lite vs Pro in simple terms: awareness-only vs combat assist, who should upgrade, and links to buy each tier.",
  },
  elite: {
    title: "ROB RUN Tier Guide (Legacy Elite Redirect)",
    description:
      "Elite tier was retired—see Lite vs Pro for current tiers, modules, and checkout on getrobruncheats.net.",
  },
  aimbot: {
    title: "ROB RUN Soft Aim & Aimbot Setup Guide",
    description:
      "FOV circles, bone select, smoothing & humanized delay for ROB RUN shootouts, tune soft aim without obvious camera snaps.",
  },
  esp: {
    title: "ROB RUN ESP & Wallhack Setup for Heists",
    description:
      "Player, cop & loot ESP through walls, distance caps, party filters & readable overlays for Looty Bay robberies on Steam.",
  },
  fov: {
    title: "ROB RUN Aim FOV vs Camera FOV | Cheat Settings",
    description:
      "Targeting FOV is not camera zoom, set ROB RUN soft aim cones, ESP range & minimap radar without killing framerate.",
  },
  skins: {
    title: "ROB RUN Skin Changer & Unlock Guide",
    description:
      "Buy the skin changer for local cosmetic previews—what changes on your screen vs what other players see online.",
  },
  "patch-day": {
    title: "ROB RUN Patch Day Checklist for Cheat Users",
    description:
      "After Kefir updates: check status, verify game files, pause loader & read Discord #status, avoid blind launches on EAC patch day.",
  },
  hwid: {
    title: "ROB RUN HWID Spoofer Guide After EAC Flag",
    description:
      "Hardware ban signs, cleanup steps, fresh Steam account tips & when to run HWID spoofer before relaunching ROB RUN.",
  },
  "buy-guide": {
    title: "How to Buy ROB RUN Cheats Safely Online",
    description:
      "Official site checkout, portal delivery, tier pick & first-session test, avoid fake APKs, DMs and cracked ROB RUN loaders.",
  },
  bones: {
    title: "ROB RUN Aimbot Bone Select & Hitbox Guide",
    description:
      "Head vs chest profiles by weapon type, bone select, visibility checks & PvP presets for ROB RUN cop and robber fights.",
  },
  "eac-error": {
    title: "ROB RUN EAC Error Fix vs HWID / UGC Help",
    description:
      "Easy Anti-Cheat init failures (E-0501 style), driver, overlay & Steam launch fixes before blaming cheats or buying recovery tools.",
  },
  external: {
    title: "External ROB RUN Loader Architecture Explained",
    description:
      "Why ROB RUN cheats run outside the game process, overlay injection, stream-proof modes & what external means at checkout.",
  },
  "stream-proof": {
    title: "Stream-Proof ROB RUN Overlays for OBS",
    description:
      "Hide ESP from capture cards & OBS while keeping on-screen visuals, stream-proof toggle tips for ROB RUN content creators.",
  },
  "map-overlay": {
    title: "ROB RUN Radar & Map Overlay ESP Guide",
    description:
      "Minimap radar, distance rings & entity dots, map overlay vs on-screen boxes for robber getaways and cop tracking.",
  },
  loot: {
    title: "ROB RUN Loot ESP | Cash & Valuables Markers",
    description:
      "See cash, crates & valuables through walls, loot ESP filters, container ranges & heist routing without max-distance clutter.",
  },
  vehicles: {
    title: "ROB RUN Vehicle ESP for Getaways",
    description:
      "Spot cars, bikes & escape routes on radar, vehicle ESP for cop chases and Looty Bay exits with distance and name tags.",
  },
  cameras: {
    title: "ROB RUN Camera ESP & Security Zones",
    description:
      "Security camera ESP and view cones, avoid blind spots in city heists with camera overlays paired with player ESP.",
  },
  recoil: {
    title: "ROB RUN Recoil Control & Aim Profiles",
    description:
      "Per-weapon recoil helpers with soft aim, smoothing drills, sensitivity pairing & robber vs cop loadout presets.",
  },
  roles: {
    title: "ROB RUN ESP Filters: Cop, Robber & Civilian",
    description:
      "Role-based ESP colors for police players, masked robbers & civilians, party checks and target priority in online heists.",
  },
  money: {
    title: "ROB RUN Money Glitches vs Loot ESP",
    description:
      "Why infinite-cash myths fail on live servers and how loot ESP on Pro helps route farming without scam download links.",
  },
  dupe: {
    title: "ROB RUN Dupe & Exploit Rumors, Fact Check",
    description:
      "Unverified dupe chatter vs server-side checks, why ROB RUN buyers should ignore scam posts and use legit tiered cheats.",
  },
  free: {
    title: "Free ROB RUN Cheats? GitHub & itch.io Risks",
    description:
      "Why free ROB RUN hack downloads are risky—use official checkout, portal loaders, and status checks after patches.",
  },
  steam: {
    title: "ROB RUN Cheats on Steam PC | EAC Requirements",
    description:
      "Launch only through Steam, accept EAC EULA & meet Windows 10/11 specs, baseline setup before installing ROB RUN hacks.",
  },
  settings: {
    title: "ROB RUN Cheat Settings: ESP, Aimbot & Radar",
    description:
      "Starter presets for player ESP, loot ESP, soft aim FOV & radar scale, safe defaults for first heist after loader install.",
  },
  "rob-run-aimbot-silent-magic-bullet": {
    title: "ROB RUN Silent Aim & Magic Bullet Myths",
    description:
      "What silent aim claims mean in ROB RUN, server validation limits, visible shots & realistic soft aim vs impossible bullets.",
  },
  "rob-run-loot-aim": {
    title: "ROB RUN Loot ESP + Aim Assist Combo Tips",
    description:
      "Pair loot markers with soft aim for fast bag fills, ranges, cop awareness & party comms during Looty Bay robberies.",
  },
  "rob-run-esp-wallhack": {
    title: "Buy ROB RUN ESP for Heists | Lite Checkout",
    description:
      "High-intent guide: what Lite ESP shows in Looty Bay, how to buy, and when to add Pro for soft aim later.",
  },
  "rob-run-auto-parry-scripts": {
    title: "ROB RUN Auto-Parry Scripts vs Soft Aim",
    description:
      "Melee timing helpers vs soft aim on Pro—what to enable in close fights and when to stay off during EAC-heavy sessions.",
  },
  "rob-run-map-modes-pvp": {
    title: "ROB RUN Map Modes, PvP & ESP Presets",
    description:
      "City districts, party queue & PvP shootouts, different ESP ranges and aim smoothing for each ROB RUN play style.",
  },
  "rob-run-anti-cheat-undetected": {
    title: "ROB RUN Anti-Cheat Undetected? Kefir + EAC Truth",
    description:
      "Kernel EAC plus server checks in ROB RUN, what cheats can still do, what Kefir blocks & how status labels update post-patch.",
  },
  "rob-run-cheats-aimbot-esp": {
    title: "Buy ROB RUN Cheats: ESP + Soft Aim Path",
    description:
      "Featured buyer guide—check status, pick Lite or Pro, checkout safely, and tune presets before public heists.",
  },
  "rob-run-accounts": {
    title: "ROB RUN Accounts After Bans | HWID & Fresh Steam",
    description:
      "Hardware vs account bans, new Steam IDs, spoofer timing & UGC appeals, rebuild access before buying ROB RUN cheats again.",
  },
};
export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}

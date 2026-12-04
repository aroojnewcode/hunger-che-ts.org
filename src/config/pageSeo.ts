/** * Unique titles, meta descriptions (≤150 chars), and on-page H1/H2 per route. * Aligned to ROB RUN cheat SERPs: ESP, aimbot, radar, loot ESP, EAC, HWID. */ export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  /** Optional visible subheading (e.g. blog index). */ h2?: string;
}
export const META_DESC_MAX = 150;
export const PAGE_SEO: Record<string, PageSeoEntry> = {
  "/": {
    title: "ROB RUN Cheats 2026 | ESP, Aimbot & HWID Spoofer",
    description:
      "ROB RUN cheats for Steam PC—Lite ESP, Pro soft aim, spoofer and skin tools. Check live status, compare tiers, buy when the loader is online.",
    h1: "ROB RUN Cheats & Hacks",
  },
  "/products/rob-run-cheats/": {
    title: "Buy ROB RUN Cheats | Lite ESP, Pro Aimbot & Spoofer",
    description:
      "Compare ROB RUN cheat tiers, Lite ESP, Pro soft aim, skin changer, HWID spoofer & UGC. Checkout and patch-day updates.",
    h1: "Buy ROB RUN Cheats",
  },
  "/products/rob-run-cheats/lite/": {
    title: "ROB RUN Lite Cheats | ESP & Map Overlay",
    description:
      "ROB RUN Lite hacks: player ESP, map overlay and FOV camera for heists and cop chases. Entry tier without soft aim on Windows Steam.",
    h1: "ROB RUN Lite Hacks, ESP & Map Overlay",
  },
  "/products/rob-run-cheats/pro/": {
    title: "ROB RUN Pro Cheats | Soft Aim & ESP Suite",
    description:
      "ROB RUN Pro hacks: soft aim, aim assist and full Lite ESP on Windows Steam. Popular tier for heists, robber runs and PvP.",
    h1: "ROB RUN Pro Hacks, Soft Aim & ESP",
  },
  "/products/rob-run-cheats/unlock-all/": {
    title: "ROB RUN Skin Changer | Local Cosmetic Preview",
    description:
      "Buy ROB RUN skin changer: preview skins and cosmetics locally on your client. Standalone checkout, see limits before you buy.",
    h1: "ROB RUN Skin Changer & Unlock All",
  },
  "/products/rob-run-cheats/hwid-spoofer/": {
    title: "ROB RUN HWID Spoofer | Beat Easy Anti-Cheat HWID Ban",
    description:
      "Reset disk, MAC & GPU IDs after EAC hardware flags. ROB RUN HWID spoofer with portal setup guides and Discord support on getrobruncheats.net.",
    h1: "ROB RUN HWID Spoofer, Reset Hardware Ban",
  },
  "/products/rob-run-cheats/ugc/": {
    title: "ROB RUN UGC Tools | Account & Ban Appeal Help",
    description:
      "Organize Steam and EAC ban appeals with ROB RUN UGC recovery tools, case docs, status tracking & appeal workflows before you rebuy.",
    h1: "ROB RUN UGC, Account Recovery & Appeals",
  },
  "/products/rob-run-cheats/utilities/": {
    title: "ROB RUN Utilities | HWID Spoofer, UGC & Skin Unlock",
    description:
      "Buy ROB RUN utility cheats: HWID spoofer vs UGC recovery, skin changer, feature lists & checkout links.",
    h1: "ROB RUN Cheat Utilities, HWID & UGC",
  },
  "/blog/": {
    title: "ROB RUN Cheat Guides 2026 | ESP, Aimbot & Setup",
    description:
      "ROB RUN hacks guides: aimbot vs ESP, loot radar, EAC patch day, HWID reset & checkout, written for Windows Steam buyers.",
    h1: "ROB RUN Cheat & Hack Guides",
    h2: "ESP, Aimbot & HWID Help",
  },
  "/forum/": {
    title: "ROB RUN Cheats Forum | ESP, Tier & Patch Q&A",
    description:
      "Community Q&A for ROB RUN on PC, ESP presets, soft aim smoothing, EAC errors, Lite vs Pro tiers and loader setup tips.",
    h1: "ROB RUN Cheats Forum, Buyer Q&A",
  },
  "/reviews/": {
    title: "ROB RUN Cheats Reviews 2026 | Lite, Pro & Spoofer",
    description:
      "Verified-style buyer notes for ROB RUN Lite, Pro, HWID spoofer & utilities after checkout, what worked, patch speed & support quality.",
    h1: "ROB RUN Cheats Reviews & Ratings",
  },
  "/faq/": {
    title: "ROB RUN Cheats FAQ | Ban Risk, EAC & Checkout",
    description:
      "Answers before you buy ROB RUN hacks: Windows setup, Steam-only play, ban risk, loader delivery, HWID spoofer use & refund rules.",
    h1: "ROB RUN Cheats FAQ",
  },
  "/terms/": {
    title: "ROB RUN Cheats Terms of Sale | License & Refunds",
    description:
      "License terms for ROB RUN hack purchases, personal use, delivery, refunds, ban disclaimer and acceptable use on getrobruncheats.net.",
    h1: "Terms of Sale",
  },
  "/about/": {
    title: "About ROB RUN Cheats | getrobruncheats.net Store",
    description:
      "Who runs ROB RUN Cheats: tiered ESP & aimbot products, utilities, patch-day loader updates and 24/7 Discord buyer support.",
    h1: "About ROB RUN Cheats",
  },
  "/status/": {
    title: "Live Status | ROB RUN Cheats Loader Online",
    description:
      "Check whether ROB RUN Lite, Pro, skin changer, HWID spoofer and UGC tools are online before checkout or launch.",
    h1: "Live status",
  },
  "/support/": {
    title: "ROB RUN Cheats Support | Loader & Checkout Help",
    description:
      "Discord support for ROB RUN loaders, EAC init errors, HWID spoofer setup, missing portal access. Open a ticket with order ID ready.",
    h1: "ROB RUN Cheats Support",
  },
  "/privacy/": {
    title: "Privacy Policy | getrobruncheats.net",
    description:
      "How getrobruncheats.net uses cookies, analytics, Discord tickets and checkout partners, and what data we retain when you browse or buy.",
    h1: "Privacy Policy",
  },
  "/404/": {
    title: "Page Not Found | ROB RUN Cheats",
    description:
      "This page is missing. Head back to ROB RUN cheats, products, buy guides or support on getrobruncheats.net.",
    h1: "Page not found",
  },
};
export function normalizeSeoPath(pathname: string): string {
  let path = pathname || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path !== "/" && !path.endsWith("/")) path = `${path}/`;
  return path;
}
export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}
export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}
export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}

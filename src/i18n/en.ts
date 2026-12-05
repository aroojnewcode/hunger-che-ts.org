import type { Translations } from "./types";
import { PRIMARY_CHECKOUT_PATH } from "../config/checkout";
import { DISCORD_URL, PRODUCT_BASE, SUPPORT_EMAIL } from "../config/site";
const productBase = PRODUCT_BASE;
export const en: Translations = {
 site: {
 name: "Hunger Cheats",
 domain: "hunger-cheats.org",
 title: "Hunger Cheats for HUNGER (2026) | Aimbot, ESP & Wallhack",
 description:
 "HUNGER on Steam PC: private aimbot, player ESP, infected & loot wallhack, HWID tools. Pick Lite or Pro—check status first, then buy.",
 discord: PRIMARY_CHECKOUT_PATH,
 },
 nav: [
 { href: `${productBase}`, label: "Products" },
 { href: "/blog/", label: "Blog" },
 { href: "/reviews/", label: "Reviews" },
 { href: "/forum/", label: "Forum" },
 { href: "/faq/", label: "FAQ" },
 { href: "/support/", label: "Support" },
 ],
 hero: {
 status: "HUNGER on Steam · Windows",
 eyebrow: "Unofficial menu for HUNGER—double-check your game version before you pay",
 title: "Hunger Cheats",
 heading: "For HUNGER on Steam PC",
 subtitle:
 "HUNGER is already unforgiving—you do not need to guess who is in the next room. Hunger Cheats is a proper in-game menu: aimbot when you want it, ESP for players, infected, and loot, plus recoil and speed tweaks if your tier includes them. Start on Lite or Pro, hit status after a patch, and grab a monthly or lifetime license when the build looks green.",
 ctaPrimary: "Get access",
 ctaPrimaryHref: PRIMARY_CHECKOUT_PATH,
 ctaDiscord: "See tiers",
 modesLabel: "Where it actually helps",
 modes: ["Extractions", "PvP scrapes", "Infected zones", "Loot routes"],
 metrics: [
 { label: "From", strong: "$35 / 30d" },
 { label: "Platform", strong: "Steam PC" },
 { label: "AC", strong: "EAC game" },
 { label: "Menu", strong: "EN / RU / ZH" },
 ],
 },
 features: {
 eyebrow: "Features",
 title: "What you get",
 subtitle:
 "Player ESP, infected reads, loot highlights, and aimbot on Pro. Pay once, load from the portal, and we ship builds when HUNGER or EAC updates.",
 items: [
 {
 title: "Aimbot (Pro)",
 subtitle: "Tune it, do not snap like a bot.",
 desc: "Bone choice, FOV, smoothing, distance cap—built for HUNGER gunfights on Steam, not rage configs that get you reported in one round.",
 bullets: [
 "FOV circle so you see what the bot sees",
 "Smoothing and max distance sliders",
 "Head, body, leg targets where supported",
 "Hold-to-aim key like a normal bind",
 ],
 tags: ["hunger aimbot", "aimbot", "target select"],
 bento: "sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-1",
 },
 {
 title: "Player ESP",
 subtitle: "See players before they see you.",
 desc: "Boxes, skeletons, names, gear, distance—kept readable when three people crash the same hallway.",
 bullets: [
 "Boxes, skeletons, snaplines, off-screen arrows",
 "Health and level when the game exposes it",
 "Filters so infected do not clutter player reads",
 ],
 tags: ["HUNGER esp", "player esp", "wallhack"],
 bento: "sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-1",
 },
 {
 title: "Infected ESP",
 subtitle: "Tell infected from players fast.",
 desc: "Separate colors and toggles for infected so you are not aiming at the wrong thing in the dark.",
 bullets: [
 "Dedicated infected overlay",
 "Distance readouts",
 "Turn categories on/off independently",
 ],
 tags: ["infected esp", "pve", "threats"],
 bento: "sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2",
 },
 {
 title: "Loot ESP",
 subtitle: "Spot stuff worth picking up.",
 desc: "Highlight loot and interactables without painting the whole map neon.",
 bullets: [
 "Loot and object ESP with distance",
 "Per-category colors",
 "Dial density down when you want a clean screen",
 ],
 tags: ["loot esp", "items", "extraction"],
 bento: "sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2",
 },
 {
 title: "Weapon & movement",
 subtitle: "Small tweaks, big comfort.",
 desc: "No-recoil, fire rate, speed cap, FOV, crosshair—only on tiers that ship those modules. Check the product page before you assume.",
 bullets: [
 "Recoil and rapid-fire options where supported",
 "Speed multiplier up to 1.8× on supported builds",
 "Custom crosshair and camera FOV",
 ],
 tags: ["no recoil", "speed", "modifiers"],
 bento:
 "sm:col-span-2 lg:col-span-8 lg:row-span-2 lg:col-start-1 lg:row-start-3",
 },
 {
 title: "Configs & stream mode",
 subtitle: "Save setups, hide overlays on stream.",
 desc: "Save profiles, switch languages, and flip stream-proof mode if you record without showing the menu.",
 bullets: [
 "Save/load config files",
 "English, Russian, Chinese UI",
 "Stream-friendly overlay toggle",
 ],
 tags: ["config", "stream proof", "profiles"],
 bento:
 "sm:col-span-2 lg:col-span-4 lg:row-span-2 lg:col-start-9 lg:row-start-3",
 },
 ],
 },
 whyUs: {
 eyebrow: "Why us",
 title: "Why buyers stick around",
 subtitle:
 "A lot of cheat sites sell dead loaders and aim that screams bot. We focus on fast patch turnarounds, aim that looks human, and Discord replies from real staff.",
 usLabel: "Hunger Cheats",
 otherLabel: "random reseller",
 rows: [
 {
 title: "Patch-day loader updates",
 desc: "patch-aware builds pushed within hours of HUNGER updates, check Discord #status before you queue a match.",
 },
 {
 title: "Humanized aim & delays",
 desc: "Smoothing, FOV limits and conservative defaults mimic real player timing, not instant snaps that get you reported and banned.",
 },
 {
 title: "Real Discord support",
 desc: "Open a ticket for loader setup, configs and HWID resets, real staff, not copy-paste FAQ replies.",
 },
 {
 title: "External loader + stream proof",
 desc: "Overlay suite with OBS-safe modes, no risky DLL injection into the HUNGER process like legacy providers still sell.",
 },
 {
 title: "Cloud preset sync",
 desc: "aimbot help, ESP and per-mode profiles backup to the portal, same sliders on any PC without rebuilding from scratch.",
 },
 {
 title: "HWID reset & license moves",
 desc: "HWID clears and machine transfers handled through Discord tickets, most providers lock one rig or charge for every swap.",
 },
 ],
 metrics: [
 {
 value: "<24h",
 title: "Patch turnaround",
 desc: "Average time to ship a loader build after major HUNGER or Easy Anti-Cheat (EAC) changes.",
 },
 {
 value: "24/7",
 title: "Discord support",
 desc: "Open a ticket for setup, configs and account issues.",
 },
 {
 value: "600+",
 title: "Active users",
 desc: "HUNGER PC players running ESP, aimbot help and utilities from hunger-cheats.org.",
 },
 ],
 },
 setup: {
 eyebrow: "Quick start",
 title: "Set up in a few minutes",
 intro:
 "A straightforward setup. Buy, load, play, with a real human one message away if anything snags.",
 steps: [
 {
 step: "01",
 title: "Choose your access",
 desc: "Pay at checkout and your key lands in the member dashboard right away.",
 linkLabel: "Instant key delivery",
 href: productBase,
 },
 {
 step: "02",
 title: "Run the loader",
 desc: "Download the loader, paste your key, and let the guided installer verify your environment. Confirm the status line after every HUNGER patch.",
 linkLabel: "Guided, 60-second install",
 href: "/blog/use-codes/",
 },
 {
 step: "03",
 title: "Tune & take over",
 desc: "Open the in-game overlay, load a preset or fine-tune sliders for your mode, and step on the map with a edge you actually control.",
 linkLabel: "Your settings, your style",
 href: "/#features",
 },
 ],
 },
 compatibility: {
 eyebrow: "Platform support",
 title: "Runs on your rig.",
 subtitle: "Check the status line before launching HUNGER after updates.",
 items: [
 "Windows 10 & 11",
 "Steam PC",
 "HUNGER client",
 "Easy Anti-Cheat (EAC)",
 "Auto updater",
 "Config cloud sync",
 "Discord support",
 "HWID reset",
 "External loader",
 ],
 },
 cheats: {
 eyebrow: "Cheat tiers",
 title: "Buy Hunger Cheats, Lite & Pro",
 subtitle:
 "Lite covers player, infected, and loot ESP; Pro adds a configurable aimbot for extraction and PvP. Confirm the status line before every session.",
 viewAll: "Shop tiers & utilities",
 explore: "Get access",
 items: [
 {
 badge: "Entry",
 tier: "Awareness",
 name: "Lite",
 title: "Buy HUNGER Lite — Player, Infected & Loot ESP",
 desc: "Lite tier covers player ESP, infected ESP, loot and object highlights, distance readouts, and off-screen indicators—no aimbot.",
 features: [
 "Player box & skeleton ESP",
 "Infected ESP",
 "Loot, chest & crate ESP",
 "2D radar overlay",
 "Stream-proof menu",
 "Config profiles",
 ],
 more: 14,
 href: `${productBase}lite/`,
 variant: "essential",
 },
 {
 badge: "Most popular",
 tier: "aimbot help",
 name: "Pro",
 title: "Buy HUNGER Pro — Aimbot + Full ESP Toolkit",
 desc: "Pro adds aimbot, bullet prediction, triggerbot, and no recoil / no spread on top of every Lite ESP module for Steam PC.",
 features: [
 "All Lite ESP & 2D radar",
 "Aimbot & bullet prediction",
 "Triggerbot",
 "No recoil & no spread",
 "Bone select & FOV smoothing",
 "Private menu presets",
 ],
 more: 28,
 href: `${productBase}pro/`,
 variant: "popular",
 },
 ],
 },
 products: {
 eyebrow: "Products",
 title: "Buy Hunger Cheats",
 heading: "ESP, Aimbot & HWID Spoofer",
 titleAccent: "& Cheats 2026",
 subtitle:
 "Lite ESP or Pro aimbot—about $35 for 30 days or $150 lifetime on partner checkout. Check live status, then open the card you need.",
 viewAll: "Shop all products",
 get: "Get access",
 explore: "Get access",
 items: [
 {
 badge: "Available",
 category: "System utility",
 title: "Buy HUNGER HWID Spoofer, Reset After Game Ban",
 subtitle:
 "HWID spoofer for Steam PC after a Easy Anti-Cheat (EAC) hardware flag",
 desc: "This HWID spoofer rotates disk serials, MAC addresses and GPU IDs after Easy Anti-Cheat (EAC) flags your machine, portal setup included before you relaunch HUNGER.",
 features: [
 "Spoofer & cleanup tools",
 "Serial profile rotation",
 "Compatibility scan",
 "Post-spoof verification",
 ],
 more: 9,
 href: `${productBase}hwid-spoofer/`,
 },
 {
 badge: "Available",
 category: "Account recovery",
 title: "Buy HUNGER UGC tools, account & ban appeals",
 subtitle: "Appeals for restricted HUNGER / Steam accounts",
 desc: "UGC recovery helps you organize Steam and EAC appeals—templates, case notes, and status tracking before you buy another key.",
 features: [
 "Appeal templates",
 "Case documentation",
 "Status tracking",
 "Discord handoff for edge cases",
 ],
 more: 6,
 href: `${productBase}ugc/`,
 },
 {
 badge: "Available",
 category: "Cosmetic utility",
 title: "Buy HUNGER skin changer, local cosmetic preview",
 subtitle: "Preview menu skins and cosmetics on your client",
 desc: "Skin changer for HUNGER: browse supported cosmetics locally. Other players still see your real inventory—not a live unlock.",
 features: [
 "Catalog search",
 "Favorites & profiles",
 "Client-only preview",
 "Standalone checkout",
 ],
 more: 5,
 href: `${productBase}unlock-all/`,
 },
 ],
 },
 blog: {
 eyebrow: "Blog",
 title: "Buyer guides",
 subtitle:
 "Tier advice, setup tips, patch-day notes, and HWID stuff. Skim before you pay.",
 latestTitle: "HUNGER Cheat & Hack Guides",
 latestTitleAccent: "ESP, Aimbot & HWID Help",
 latestSubtitle:
 "Short reads on ESP, aim, loaders, and utilities — patched when buyers actually hit new errors in Discord.",
 filterAll: "All articles",
 sortLabel: "Sort by",
 sortNewest: "Newest first",
 sortOldest: "Oldest first",
 sortShortRead: "Shortest read",
 sortLongRead: "Longest read",
 emptyFilter: "No articles match this filter.",
 viewAll: "Browse buy guides",
 read: "Read & buy",
 items: [
 {
 tag: "Features",
 title: "HUNGER loot ESP: Zoom, Distance Rings & FOV Cone",
 slug: "map-overlay",
 image: "/images/blog/hunger-cheats-showcase.webp",
 desc: "How HUNGER loot ESP works, zoom, distance rings, FOV cone and entity tracking, versus on-screen ESP boxes and aimbot.",
 date: "Nov 11, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Features",
 title: "HUNGER Loot ESP: Weapons, Ammo, Armor & Equipment",
 slug: "loot",
 image: "/images/blog/hunger-police-garage.webp",
 desc: "Loot ESP shows supported weapons, ammo, armor and equipment through walls, what it does and what it never does.",
 date: "Nov 11, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Features",
 title: "HUNGER Vehicle ESP: Owner, Driver & Speed",
 slug: "vehicles",
 image: "/images/blog/hunger-gameplay-hook.webp",
 desc: "Vehicle ESP for HUNGER, owners, drivers, speed and status tags for chases, getaways and PvP roads.",
 date: "Nov 11, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Features",
 title: "HUNGER Camera ESP: Normal, Broken & Alarm States",
 slug: "cameras",
 image: "/images/blog/hunger-gameplay-extraction.webp",
 desc: "Camera ESP for HUNGER security cams, Normal, Broken and Alarm states, and what overlays never disable.",
 date: "Nov 11, 2026",
 readTime: "5 min read",
 },
 {
 tag: "Features",
 title: "HUNGER No Recoil, No Spread & No Sway Explained",
 slug: "recoil",
 image: "/images/blog/hunger-gameplay-pvp.webp",
 desc: "What No Recoil, No Spread and No Sway change on HUNGER weapons, and what they are not.",
 date: "Nov 11, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Features",
 title: "HUNGER Target Filters: Police, Robbers, Civilians & NPCs",
 slug: "roles",
 image: "/images/blog/hunger-gameplay-rob2.webp",
 desc: "Role filters for Police, Robbers, Civilians and NPCs, plus Ignore Dead, Knocked and In Vehicle.",
 date: "Nov 11, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Money Glitch: Is Unlimited Cash Available?",
 slug: "money",
 image: "/images/blog/hunger-skin-changer.webp",
 desc: "HUNGER money glitch searches explained, why unlimited cash is unverified and what we actually list.",
 date: "Nov 11, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Dupe Glitch: Duplication Claims vs Reality",
 slug: "dupe",
 image: "/images/blog/hunger-cheats-showcase.webp",
 desc: "HUNGER dupe searches, why clips go stale and why loot ESP is not item copying.",
 date: "Nov 11, 2026",
 readTime: "5 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Free Cheats: Why Paid Access Beats Random Downloads",
 slug: "free",
 image: "/images/blog/hunger-police-garage.webp",
 desc: "Free cheat download risks, malware, fake “safe” files and portal access.",
 date: "Nov 11, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Guides",
 title: "Hunger Cheats on Steam PC: Windows, Display Modes & EAC",
 slug: "steam",
 image: "/images/blog/hunger-gameplay-hook.webp",
 desc: "Steam PC compatibility, Windows 10/11, Borderless/Windowed, Early Access patches and EAC checks.",
 date: "Nov 11, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Guides",
 title: "Best HUNGER Settings: FPS, Sensitivity & Keybinds Guide",
 slug: "settings",
 image: "/images/blog/hunger-gameplay-extraction.webp",
 desc: "Find the best HUNGER settings for smoother FPS, comfortable sensitivity, clear visuals and smarter keybinds. Set up your game and improve consistently.",
 date: "Nov 11, 2026",
 readTime: "12 min read",
 },
 {
 tag: "Features",
 title: "HUNGER Aimbot: Bones, FOV, Silent Aim and Magic Bullet",
 slug: "hunger-aimbot-silent-magic-bullet",
 image: "/images/blog/hunger-gameplay-pvp.webp",
 desc: "How a HUNGER aimbot picks bones, FOV, silent aim and magic bullet, plus when to prefer chest locks on SMG, shotgun and pistol fights.",
 date: "Nov 10, 2026",
 readTime: "11 min read",
 },
 {
 tag: "Features",
 title: "HUNGER Loot Aim: Faster Pickups, Farm Helpers and FOV",
 slug: "hunger-loot-aim",
 image: "/images/blog/hunger-gameplay-rob2.webp",
 desc: "Loot aim nudges your crosshair toward cash, weapons and loot markers so you clear routes faster, how FOV, silent loot aim and auto-pickup helpers work in extraction and PvP.",
 date: "Nov 10, 2026",
 readTime: "10 min read",
 },
 {
 tag: "Features",
 title:
 "HUNGER ESP and Wallhack: Health, Levels, Skeletons and Upgrades",
 slug: "hunger-esp-wallhack",
 image: "/images/blog/hunger-skin-changer.webp",
 desc: "HUNGER ESP draws boxes, skeletons, health, loot and NPC info through walls, plus loot ESP and a loot ESP for extractions and open districts.",
 date: "Nov 10, 2026",
 readTime: "9 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Scripts and Movement Macros Explained",
 slug: "hunger-auto-parry-scripts",
 image: "/images/blog/hunger-cheats-showcase.webp",
 desc: "How HUNGER script helpers and movement macros work, why perfect timing gets reported, and which toggles to leave off in live extractions.",
 date: "Nov 10, 2026",
 readTime: "8 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Map Cheats: Districts, camps and hideouts and PvP",
 slug: "hunger-map-modes-pvp",
 image: "/images/blog/hunger-police-garage.webp",
 desc: "How ESP and loot aim matter across Early Access districts, extractions, safehouses, open-world PvP and Practice routes.",
 date: "Nov 10, 2026",
 readTime: "9 min read",
 },
 {
 tag: "Guides",
 title:
 "HUNGER Anti-Cheat: EAC Curse, Reports and What Status Labels Mean",
 slug: "hunger-anti-cheat-undetected",
 image: "/images/blog/hunger-gameplay-hook.webp",
 desc: "GOOD FUN CORPORATION’s anti-cheat ban flow, player reports after Early Access, and what status labels mean on hunger-cheats.org, status labels, patch updates and HWID keys.",
 date: "Nov 10, 2026",
 readTime: "8 min read",
 },
 {
 tag: "Guides",
 title:
 "What Are Hunger Cheats? Private Tools for Story & live extraction PvP",
 slug: "what-are-hunger-cheats",
 image: "/images/blog/hunger-gameplay-extraction.webp",
 desc: "Hunger Cheats are private tools for HUNGER, aimbot, player ESP, recoil helpers and a stealth loader built for PvP shootouts and extractions.",
 date: "Nov 9, 2026",
 readTime: "8 min read",
 },
 {
 tag: "Features",
 title: "HUNGER Aimbot, ESP & Auto-Win Timing, What Actually Helps",
 slug: "hunger-aimbot-esp-explained",
 image: "/images/blog/hunger-gameplay-pvp.webp",
 desc: "How HUNGER aimbot, player ESP, and assist timing helpers actually work, slider-controlled aimbot, run reading and shot timing for extraction and PvP.",
 date: "Nov 9, 2026",
 readTime: "9 min read",
 },
 {
 tag: "Guides",
 title: "Hunger Cheats, How the Stealth Loader Stays Clean",
 slug: "undetected-hunger-cheats",
 image: "/images/blog/hunger-gameplay-rob2.webp",
 desc: "How Hunger Cheats stay clean: encrypted memory loader, daily HUNGER build monitoring and fast pause when a patch or anti-cheat change looks risky.",
 date: "Nov 8, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Guides",
 title: "Hunger Cheats for extractions and PvP",
 slug: "hunger-cheats-ranked-party-queue",
 image: "/images/blog/hunger-skin-changer.webp",
 desc: "Which modes Hunger Cheats cover: extractions, PvP, PvP and Practice, with per-mode presets.",
 date: "Nov 8, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Guides",
 title: "Are Hunger Cheats Safe? EAC Curse, Reports & Status",
 slug: "are-hunger-cheats-safe",
 image: "/images/blog/hunger-cheats-showcase.webp",
 desc: "Are Hunger Cheats safe? platform ban, player reports, and what status labels mean on hunger-cheats.org, no fake “undetected forever” hype.",
 date: "Nov 7, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Guides",
 title: "Buy Hunger Cheats vs Console Codes, What Works Online",
 slug: "cheat-codes",
 image: "/images/blog/hunger-police-garage.webp",
 desc: "Offline Practice and trainer tools differ from extraction and PvP. See what works in practice and when a private loader with ESP and aimbot help is needed.",
 date: "Aug 20, 2026",
 readTime: "10 min read",
 },
 {
 tag: "Guides",
 title: "Hunger Cheats Setup Tips, From Practice to Live PvP",
 slug: "console-tips",
 image: "/images/blog/hunger-gameplay-hook.webp",
 desc: "Outgrown offline practice? Compare Lite ESP and Pro aimbot for extraction and PvP, then checkout when status is online.",
 date: "Aug 19, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Setup",
 title: "How to Buy & Activate Hunger Cheats After Checkout",
 slug: "use-codes",
 image: "/images/blog/hunger-gameplay-extraction.webp",
 desc: "Bought Hunger Cheats? Portal login, loader download, conservative presets and first-launch checks so your ESP and aimbot help run in extractions, PvP and open districts.",
 date: "Aug 18, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Features",
 title: "Hunger Cheats Features, ESP aimbot & Utilities",
 slug: "features",
 image: "/images/blog/hunger-gameplay-pvp.webp",
 desc: "Feature guide: Player ESP, loot ESP, aimbot and FOV by Lite vs Pro—compare modules before checkout.",
 date: "Aug 18, 2026",
 readTime: "12 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Private Loader vs Offline Trainers, Buy the Right Tool",
 slug: "console-cmds",
 image: "/images/blog/hunger-gameplay-rob2.webp",
 desc: "Built-in offline trainers do not carry into online ranked or live extractions. Why buyers choose a private loader with ESP and aimbot help, tiers, checkout and portal access.",
 date: "Aug 17, 2026",
 readTime: "8 min read",
 },
 {
 tag: "Guides",
 title: "Buy HUNGER Lite vs Pro Cheats, Which Tier?",
 slug: "lite-vs-pro",
 image: "/images/blog/hunger-skin-changer.webp",
 desc: "Lite for ESP and loot ESP, Pro for aimbot help. Compare tiers side by side and buy the Hunger cheat tier that fits your game mode and playstyle.",
 date: "Aug 16, 2026",
 readTime: "5 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Tiers Guide (Lite vs Pro)",
 slug: "elite",
 image: "/images/blog/hunger-cheats-showcase.webp",
 desc: "Elite tier is retired. This page forwards to Lite vs Pro so you know which checkout to open.",
 date: "Aug 16, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Setup",
 title: "Buy HUNGER Aimbot, aimbot, Silent Aim & Bones",
 slug: "aimbot",
 image: "/images/blog/hunger-police-garage.webp",
 desc: "aimbot lives on Pro. Set bones, FOV, and smoothing so shots look natural in extraction and PvP.",
 date: "Nov 10, 2026",
 readTime: "8 min read",
 },
 {
 tag: "Setup",
 title: "Buy HUNGER ESP & Wallhack, Health, Levels & Map",
 slug: "esp",
 image: "/images/blog/hunger-gameplay-hook.webp",
 desc: "Player ESP and loot ESP ship on Lite—filters, distance, and PvP colors in plain steps.",
 date: "Nov 10, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Setup",
 title: "HUNGER Aimbot FOV, Tight Circles vs Wide Whips",
 slug: "fov",
 image: "/images/blog/hunger-gameplay-extraction.webp",
 desc: "Aimbot FOV sets how far from your crosshair HUNGER aimbot searches, why a small circle reads natural and a wide FOV looks like a whip onto a vehicle chase target.",
 date: "Nov 10, 2026",
 readTime: "5 min read",
 },
 {
 tag: "Guides",
 title: "Buy HUNGER Unlock All, Skin & Cosmetic Preview Utility",
 slug: "skins",
 image: "/images/blog/hunger-gameplay-pvp.webp",
 desc: "Skin changer checkout for local previews—what you see on your PC vs what teammates see online.",
 date: "Aug 14, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Guides",
 title: "HUNGER Patch Day Checklist Before You Buy Hacks",
 slug: "patch-day",
 image: "/images/blog/hunger-gameplay-rob2.webp",
 desc: "HUNGER or Easy Anti-Cheat (EAC) patch just dropped? check status, pick the right tier and buy safely, patch-day checklist for checkout and first launch.",
 date: "Aug 13, 2026",
 readTime: "5 min read",
 },
 {
 tag: "Guides",
 title: "Buy HUNGER HWID Spoofer After an Game Ban, Reset Guide",
 slug: "hwid",
 image: "/images/blog/hunger-skin-changer.webp",
 desc: "Hardware flagged after a Easy Anti-Cheat (EAC) ban? Buy HUNGER HWID Spoofer, compare it to a new account, and see when UGC appeal help fits. Checkout at hunger-cheats.org.",
 date: "Aug 13, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Guides",
 title: "How to Buy Hunger Cheats in 2026 (Lite or Pro)",
 slug: "buy-guide",
 image: "/images/blog/hunger-cheats-showcase.webp",
 desc: "Status check, tier pick, checkout, portal login, and first test session—written for first-time buyers.",
 date: "Aug 12, 2026",
 readTime: "5 min read",
 },
 {
 tag: "Setup",
 title: "HUNGER Aimbot Bones, Head vs Chest by Weapon",
 slug: "bones",
 image: "/images/blog/hunger-police-garage.webp",
 desc: "Bone select for HUNGER aimbot, when SMG, shotgun and pistol fights favor chest locks over head locks, and how to save per-weapon profiles on Pro.",
 date: "Nov 10, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Guides",
 title:
 "Easy Anti-Cheat (EAC) Errors vs Buying HUNGER UGC or HWID Help",
 slug: "eac-error",
 image: "/images/blog/hunger-gameplay-hook.webp",
 desc: "An Steam or Easy Anti-Cheat (EAC) launch error is usually not a ban. Quick checks first, then when to buy UGC appeal workflows or HWID Spoofer. Then get access to Hunger Cheats.",
 date: "Aug 11, 2026",
 readTime: "6 min read",
 },
 {
 tag: "Guides",
 title: "Buy External Hunger Cheats, External Loader Delivery",
 slug: "external",
 image: "/images/blog/hunger-gameplay-extraction.webp",
 desc: "Why buyers choose external Hunger Cheats: private loader, portal updates and cloud configs. Compare tiers and get access instead of risky free downloads.",
 date: "Aug 11, 2026",
 readTime: "7 min read",
 },
 {
 tag: "Setup",
 title: "Buy Stream-Proof Hunger Cheats for Creators, OBS Safe Overlay",
 slug: "stream-proof",
 image: "/images/blog/hunger-gameplay-pvp.webp",
 desc: "Stream Proof hides your ESP and aim-assist overlay from OBS and Game Bar. Included on every tier, compare Hunger Cheats for creators and get access.",
 date: "Aug 10, 2026",
 readTime: "5 min read",
 },
 ],
 },
 toolkit: {
 eyebrow: "The full toolkit",
 title: "What Hunger Cheats unlock",
 subtitle:
 "Built patch-first and tuned every patch cycle. Run a subtle profile in open districts, then open it up for high-heat live extraction PvP.",
 categories: [
 {
 id: "gameplay",
 title: "Combat & awareness",
 features: [
 {
 title: "aimbot & smoothing",
 desc: "Soft pull on SMGs, shotguns, and rifles. Start conservative, tighten only when you mean it.",
 },
 {
 title: "Player & infected ESP",
 desc: "Boxes, skeletons, and distance on players, infected, and loot — even in messy extractions.",
 },
 {
 title: "Vehicle ESP",
 desc: "Spot supplies and extraction routes on the 2D radar before you commit to a push.",
 },
 {
 title: "Recoil & spread helpers",
 desc: "Tune weapon sway and spread per gun category instead of maxing everything at once.",
 },
 ],
 },
 {
 id: "spoofers",
 title: "Hardware & account recovery",
 features: [
 {
 title: "HWID Spoofer",
 desc: "Rotate disk, MAC and GPU IDs after a GOOD FUN CORPORATION hardware flag, separate utility product.",
 },
 {
 title: "UGC appeal tools",
 desc: "Document and track Steam or GOOD FUN CORPORATION account restrictions, not a combat module.",
 },
 {
 title: "Portal license reset",
 desc: "Move your key to a new PC through support when you replace hardware.",
 },
 {
 title: "Clean reinstall path",
 desc: "Guided cleanup before you relaunch HUNGER after a ban.",
 },
 ],
 },
 {
 id: "rage",
 title: "Economy & grind",
 features: [
 {
 title: "Loot markers",
 desc: "Highlight pickups and stash points along your route, keep distance caps modest online.",
 },
 {
 title: "Loot aim helpers",
 desc: "Nudge aim toward markers during farm sessions, not mid gunfight.",
 },
 {
 title: "Treasure & hunting ESP",
 desc: "Animal and collectible overlays for open districts grinding.",
 },
 {
 title: "Gold & cash route hints",
 desc: "Optional reminders for repeatable economy loops, humanized timing only.",
 },
 ],
 },
 {
 id: "party",
 title: "live extractions progression",
 features: [
 {
 title: "live extractions mission helpers",
 desc: "Let the AI cover your role during live extraction sessions.",
 },
 {
 title: "XP Boost",
 desc: "Level up and progress far faster than a normal grind.",
 },
 {
 title: "Unlock All Skins",
 desc: "Preview every cosmetic unlock locally on your client.",
 },
 {
 title: "Loot Trade Tracker",
 desc: "Live market signals to snipe and spot cash and loot farm routes.",
 },
 ],
 },
 {
 id: "qol",
 title: "Quality of life",
 features: [
 {
 title: "Skip Pack Animations",
 desc: "Skip long loot animations so you get back to the fight faster.",
 },
 {
 title: "Instant Challenge Clear",
 desc: "Clear practice challenges in one click.",
 },
 {
 title: "Match Timer Helper",
 desc: "Shorten or instantly end Practice and bot matches.",
 },
 {
 title: "Desync & Alt-Tab Bypass",
 desc: "Stay connected through server desyncs and alt-tabs with no penalties.",
 },
 ],
 },
 ],
 },
 workflow: {
 eyebrow: "How it works",
 badge: "4 easy steps",
 titleBefore: "From status check to",
 titleHighlight: "saved profile.",
 subtitle:
 "A straight path from purchase to a HUNGER profile you can reuse every session.",
 ctaLabel: "Get access",
 ctaHref: PRIMARY_CHECKOUT_PATH,
 ctaSecondary: "Pre-purchase FAQ",
 ctaSecondaryHref: "/faq/",
 items: [
 {
 num: "01",
 phase: "Before purchase",
 title: "Check Steam Early Access build status",
 desc: "Open the live status page before you buy or launch.",
 },
 {
 num: "02",
 phase: "Checkout",
 title: "Choose your tier",
 desc: "Pick Lite or Pro, the access level that matches how you play.",
 },
 {
 num: "03",
 phase: "Loader",
 title: "Launch & configure",
 desc: "Download from the portal, enable modules, and tune smoothing in the Practice or bot matches.",
 },
 {
 num: "04",
 phase: "In-game",
 title: "Save your profile",
 desc: "When settings feel right, save extraction and PvP presets to the cloud.",
 },
 ],
 },
 fieldNotes: {
 eyebrow: "Field notes",
 title: "Built for how HUNGER plays.",
 items: [
 {
 num: "01",
 title: "Patch-day ready",
 desc: "Patch notes hit Discord and the portal before the official patch notes, check before you queue a match.",
 },
 {
 num: "02",
 title: "Conservative defaults",
 desc: "Start with safe smoothing and ESP ranges, then tune up, not the other way around.",
 },
 {
 num: "03",
 title: "Real Discord support",
 desc: "Stuck on the loader or aim-assist configs? Discord staff walk you through it, not copy-paste FAQs.",
 },
 ],
 },
 support: {
 eyebrow: "Support",
 title: "Hunger Cheats Support",
 titleAccent: "Loader & Checkout Help",
 subtitle:
 "Open a Discord ticket for HUNGER loader errors, HWID Spoofer setup and checkout help, or use the cards below for self-serve answers first.",
 channels: [
 {
 icon: "navBlog",
 title: "Setup & guides",
 desc: "Walkthroughs for ESP, aimbot, loader setup, patch days, and utilities, read before you open a ticket.",
 linkLabel: "Setup & guides",
 href: "/blog/",
 },
 {
 icon: "navFaq",
 title: "Pre-purchase FAQ",
 desc: "Tier differences, ban risk, Windows requirements, and what happens after you buy, before you open a ticket.",
 linkLabel: "Read FAQ",
 href: "/faq/",
 },
 {
 icon: "package",
 title: "Products & tiers",
 desc: "Compare Lite, Pro, skin unlock, HWID spoofer and UGC—module lists, screenshots, and checkout.",
 linkLabel: "Browse products",
 href: productBase,
 },
 {
 icon: "navProducts",
 title: "Before you buy",
 desc: "Compare tiers, checkout steps, ban risk, and what lands in your portal after payment.",
 linkLabel: "Before you buy",
 href: "/blog/buy-guide/",
 },
 ],
 ticketTitle: "Include in your Discord ticket",
 ticketItems: [
 {
 title: "Order ID",
 desc: "Your checkout order ID from the purchase confirmation.",
 },
 {
 title: "Issue type",
 desc: "Loader, HWID Spoofer, skin unlock, or account access, say which one.",
 },
 {
 title: "Error screenshot",
 desc: "Exact error text or a screenshot from the loader or game.",
 },
 ],
 },
 faq: {
 eyebrow: "FAQ",
 title: "Hunger Cheats FAQ",
 titleAccent: "Buy, Setup & Ban Risk",
 subtitle:
 "Straight answers on tiers, ban risk, Windows setup, and what hits your portal after you pay.",
 items: [
 {
 num: "01",
 q: "Where do I check if Hunger Cheats are online?",
 a: "Open the live status page at /status/ and the Discord #status channel. Always check after a HUNGER patch or a Easy Anti-Cheat (EAC) update.",
 },
 {
 num: "02",
 q: "What happens after I buy?",
 a: "Your portal unlocks the loader, setup guide and config library via our checkout. Follow the guide before launching HUNGER.",
 },
 {
 num: "03",
 q: "Can I get banned using third-party Hunger Cheats?",
 a: "Yes, any modification carries risk. Easy Anti-Cheat (EAC), GOOD FUN CORPORATION and online matchmaking keep evolving detection and reports. Read current status and accept the risk before use.",
 },
 {
 num: "04",
 q: "Which platforms are supported?",
 a: "HUNGER via Steam on Windows 10/11 64-bit only. macOS, Linux and consoles are not supported.",
 },
 {
 num: "05",
 q: "Can I move my license to a new PC?",
 a: "Yes, use the HWID reset in your portal or open a Discord ticket. Limits depend on your tier.",
 },
 {
 num: "06",
 q: "Where are products and utilities listed?",
 a: "Hunger Cheats, HWID Spoofer and UGC live at hunger-cheats.org/products/hunger-cheats with feature lists and checkout via our partner.",
 },
 ],
 },
 footer: {
 tagline:
 "HUNGER ESP, aimbot, and utilities for Windows Steam — hunger-cheats.org",
 explore: "Shop",
 exploreLinks: [
 {
 href: "/",
 label: "What you can buy",
 ariaLabel: "Features",
 scrollTarget: "features",
 },
 {
 href: "/products/hunger-cheats/pro/",
 label: "Buy Hunger Cheats",
 ariaLabel: "Hunger Cheats",
 },
 {
 href: "/products/hunger-cheats/",
 label: "Shop all products",
 ariaLabel: "Products",
 },
 { href: "/reviews/", label: "Buyer reviews", ariaLabel: "Reviews" },
 { href: "/blog/", label: "Buy guides & tier tips", ariaLabel: "Blog" },
 { href: "/faq/", label: "Pre-purchase FAQ", ariaLabel: "FAQ" },
 ],
 support: "Support",
 legal: "Legal",
 privacy: "Privacy Policy",
 terms: "Terms & Conditions",
 about: "About",
 },
 legalPages: {
 about: {
 title: "About Hunger Cheats, Hunger Cheats Store",
 description:
 "Meet the team behind hunger-cheats.org, buy Hunger Cheats with ESP, aimbot and Windows utilities, plus patch-day updates and Discord help after checkout.",
 sections: [
 {
 heading: "Who we are",
 paragraphs: [
 "Hunger Cheats (hunger-cheats.org) is a buyer-focused storefront for Hunger Cheats on Steam PC. We publish tier comparisons, setup guides, and honest risk notes so you know what you are purchasing before checkout, not vague marketing copy.",
 "Editorial guides are written and updated by the Editorial team after each major HUNGER or Easy Anti-Cheat (EAC) patch cycle. Every blog post shows a “Last verified” date so you can see when the recommendations were last checked against the status line.",
 "We are not GOOD FUN CORPORATION, Valve, or Easy Anti-Cheat (EAC). HUNGER is a trademark of its respective owners. Product names here describe third-party software (ESP, aimbot, utilities), not official game features.",
 ],
 },
 {
 heading: "Editorial team",
 paragraphs: [
 "Jordan Hale, Editorial lead. Owns buy-guide accuracy, SERP intent mapping (one primary URL per search), and the “Last verified” cadence after HUNGER or EAC patches.",
 "Sam Rivera, Product & status editor. Cross-checks module lists on Lite, Pro, HWID and UGC pages against the operator portal and updates the homepage status banner language when builds flip Online, Updating, or Offline.",
 "Corrections and byline questions: open a Discord ticket from the Support page with the article URL, HUNGER build, and a screenshot. Public corrections policy is in the next section.",
 ],
 },
 {
 heading: "How we verify live status",
 paragraphs: [
 "The homepage status banner is the source of truth for Cheats, HWID Spoofer and UGC. Labels such as Online, Updating or Offline are set by operators after loader checks against the current Steam HUNGER build and Easy Anti-Cheat (EAC) revisions, not by automatic marketing claims.",
 "When status flips to Updating or Offline, we pause Get access recommendations in Discord #status and ask buyers to wait for a portal rebuild. Blog “Last verified” dates are refreshed after those checks so guides do not outrun the live loader.",
 "Online never means risk-free. It means our current private build is shipping for the listed status window. Player reports, capture clips and future EAC changes can still lead to bans.",
 ],
 },
 {
 heading: "Editorial standards & corrections",
 paragraphs: [
 "Editorial team maintains buy guides, feature explainers and myth pages (money glitch, dupe, free downloads). We prefer primary URLs on hunger-cheats.org, product pages for shopping and blog posts for how-to, and we consolidate thin or duplicate paths with 301 redirects.",
 "If a guide is wrong after a patch, open a Discord ticket with the article URL, HUNGER build and a screenshot. We correct factual errors, outdated module lists and broken internal links; we do not rewrite history to hide risk language.",
 "Material corrections are noted on the article (“Last verified” date) and, when needed, summarized in Discord #status. We do not publish FAQPage or HowTo rich-result schema on commercial pages, structured data stays JSON-LD for Organization, WebSite, Product, BlogPosting and breadcrumbs with on-domain canonical URLs.",
 ],
 },
 {
 heading: "What we sell",
 paragraphs: [
 "Live catalog: Lite and Pro Hunger Cheats (ESP, aimbot, loot ESP), Skin Changer for local cosmetic preview, HWID Spoofer after hardware flags, and UGC for structured Steam / account appeals.",
 "Compare HWID vs UGC on the utilities page before you buy a recovery tool. See the skins guide for skin changer limits.",
 "Every listing links to checkout through our payment partner. After purchase, your operator portal provides the loader, setup guide, and config library for the product you bought.",
 ],
 },
 {
 heading: "How buying works",
 paragraphs: [
 "Use Get access on the homepage or product page to open checkout. You will complete payment on our partner checkout, then receive portal access for downloads. Keep your order confirmation email, support tickets ask for that order ID.",
 "Not sure what to pick? Start with the buy guide, the features map, or the pre-purchase FAQ. Buyer reviews on /reviews/ describe real setups in extraction and PvP (ESP tuning, stream-proof overlays, spoofer workflows).",
 "We do not sell loader files through Discord DMs or random download links. Only use files from your portal after checkout.",
 ],
 },
 {
 heading: "How we update after HUNGER patches",
 paragraphs: [
 "HUNGER patch days and Easy Anti-Cheat (EAC) updates can disable modules until a new build ships. We post status on the homepage banner and in Discord #status when builds are online, testing, or offline.",
 "Pro buyers get faster patch turnaround when slots are available. If the banner shows offline, do not launch modules, wait for the updated loader and read the HUNGER patch day checklist on the blog before rejoining online modes.",
 "Blog posts cover post-patch workflows: checking status, downloading the latest loader, loading conservative presets, and when HWID Spoofer or UGC help applies after a ban.",
 ],
 },
 {
 heading: "Proof and self-serve answers",
 paragraphs: [
 "The FAQ answers tier differences, ban risk, Windows/Steam/Steam requirements, and what happens after checkout. The forum hosts buyer-style Q&A on ESP setup, aim-assist smoothing, and utility choice, search there before opening a ticket.",
 "Product pages include gameplay screenshots updated for current patches. Reviews are labeled by product (Lite, Pro, HWID Spoofer, skin unlock) so you can read feedback relevant to your purchase.",
 ],
 },
 {
 heading: "Support",
 paragraphs: [
 "Loader errors, HWID Spoofer setup, and checkout questions go through Discord tickets (linked on the Support page). Include your order ID, Windows build, HUNGER game mode, and a screenshot of any error text.",
 "For billing or refund policy questions, read the Terms of Sale first, then open a ticket if your case matches the supported refund criteria (fault on our side on a supported setup with the status banner online).",
 ],
 },
 ],
 },
 privacy: {
 title: "Privacy Policy, Data, Cookies & Checkout",
 description:
 "Privacy policy for hunger-cheats.org: how we handle cookies, analytics, Discord tickets, checkout partners, data retention and your rights as a shopper.",
 sections: [
 {
 heading: "Scope",
 paragraphs: [
 "This privacy policy covers hunger-cheats.org, the marketing site, guides, and product pages. It does not govern third-party checkout, payment processing, or your operator portal; those services have their own policies when you leave our domain.",
 "Last updated: October 2026. We may revise this page when our analytics or support tools change; material updates will be reflected in the date above.",
 ],
 },
 {
 heading: "Information we collect",
 paragraphs: [
 "When Google Analytics is enabled, we may receive aggregated metrics such as pages viewed, referral source, device category, browser, and approximate geography. We use this to see which buy guides and product pages help shoppers, not to build individual advertising profiles on this site.",
 "If you open a Discord support ticket, we see what you send there: Discord username, message text, attachments you choose to upload, and any order ID or email you provide for billing lookup.",
 "We do not ask for your HUNGER account password on hunger-cheats.org. We do not store payment card numbers, CVV codes, or full billing addresses on this domain.",
 ],
 },
 {
 heading: "Information we do not sell",
 paragraphs: [
 "We do not sell your personal information to data brokers. Affiliate checkout links may use their own tracking when you complete a purchase on the checkout domain, that processing is governed by the checkout provider’s policy, not this page.",
 ],
 },
 {
 heading: "How we use data",
 paragraphs: [
 "Analytics inform content updates: which FAQ topics need expansion, which product pages get the most pre-purchase traffic, and whether mobile readers can load guides quickly.",
 "Support data is used only to troubleshoot loader issues, utility setup, or order access. Staff may reference your ticket history if you follow up on the same order ID.",
 ],
 },
 {
 heading: "Cookies and local storage",
 paragraphs: [
 "Analytics cookies (when enabled) measure traffic volume. You can block or delete cookies in your browser; the site remains readable without them.",
 "We store theme preference (light or dark) in local storage so your choice persists between visits. That value stays on your device unless you clear site data.",
 "We do not use advertising cookies on hunger-cheats.org for retargeting across unrelated websites.",
 ],
 },
 {
 heading: "Checkout and delivery partners",
 paragraphs: [
 "Clicking Get access opens our checkout partner in the same browser tab to pay and receive portal credentials. Name, email, payment method, and fraud-prevention signals are handled by that provider.",
 "We may receive confirmation that a purchase completed (for example order ID and product tier) through support workflows you initiate, we do not host the payment form itself.",
 ],
 },
 {
 heading: "Security",
 paragraphs: [
 "hunger-cheats.org is served over HTTPS. Do not send payment details or portal passwords through Discord tickets; use the official checkout and portal only.",
 ],
 },
 {
 heading: "Data retention",
 paragraphs: [
 "Analytics retention follows the configuration in Google Analytics when the service is active. Discord ticket content is kept as long as needed to resolve the issue and for reasonable follow-up on the same order.",
 "You may ask us to delete support messages that are no longer needed after a case is closed, subject to legal or fraud-prevention holds.",
 ],
 },
 {
 heading: "Your choices and rights",
 paragraphs: [
 "You can opt out of analytics cookies via browser settings or extensions. For portal or billing data held by the checkout provider, contact that provider using the links in your order email.",
 "For privacy questions about hunger-cheats.org or Discord tickets, open a ticket from the Support page. For purchase disputes, see the Terms of Sale.",
 ],
 },
 {
 heading: "Children",
 paragraphs: [
 "hunger-cheats.org is not directed at children under 13, and we do not knowingly collect personal information from children. HUNGER is rated for mature audiences; purchasers must comply with Steam, Steam and local age rules.",
 ],
 },
 ],
 },
 terms: {
 title: "Hunger Cheats Terms of Sale",
 description:
 "Rules for purchasing Hunger Cheats licenses on hunger-cheats.org, delivery, personal use, refunds, Easy Anti-Cheat (EAC) risk and acceptable product use.",
 sections: [
 {
 heading: "Agreement",
 paragraphs: [
 "Last updated: September 2026. By using hunger-cheats.org or completing checkout for any product listed here, you agree to these Terms & Conditions and our Privacy Policy.",
 ],
 },
 {
 heading: "What you purchase",
 paragraphs: [
 "We sell access to Hunger cheat tiers (Lite and Pro) and utility tools (HWID Spoofer, skin unlock / Skin Changer) delivered through a portal and loader for Steam on Windows.",
 "Feature lists on each product page describe what is included at the time of purchase. Modules can change when HUNGER or Easy Anti-Cheat (EAC) updates.",
 ],
 },
 {
 heading: "Checkout and delivery",
 paragraphs: [
 "Payment and license delivery run on external checkout pages. hunger-cheats.org does not process or store payment card numbers.",
 "After purchase, use the portal linked from your order flow to download the current loader and setup guide before launching HUNGER.",
 ],
 },
 {
 heading: "License use",
 paragraphs: [
 "Licenses are for your personal use only. Do not share loader files, portal logins, or license keys. HWID and device limits depend on your tier and are enforced in the portal.",
 ],
 },
 {
 heading: "Refunds and purchases",
 paragraphs: [
 "All sales are final once checkout completes. We do not refund change-of-mind purchases, account bans, Easy Anti-Cheat (EAC) bans, or issues caused by ignoring setup guides or running modules while the status banner shows offline.",
 "If the product does not work as described on a supported setup, HUNGER on Windows 10/11, current loader from the portal, and the status line showing online when you started, open a ticket on our Discord. Include your order ID, Windows version, HUNGER client build, and screenshots or exact error text from the loader.",
 "We may, at our discretion, offer a fix, replacement access, or partial/full refund when we confirm a fault on our side. We are not obligated to approve every request.",
 ],
 },
 {
 heading: "Availability and risk",
 paragraphs: [
 "Third-party tools for HUNGER can conflict with game updates and Easy Anti-Cheat (EAC). GOOD FUN CORPORATION and online services may take action against accounts. You use this software at your own risk, including possible bans.",
 "Check the homepage status banner before every session. Do not queue online matches while modules are offline or misaligned after a patch.",
 ],
 },
 {
 heading: "Changes",
 paragraphs: [
 "We may update these terms. The “Last updated” date at the top will change when we do. Continued use of the site after changes means you accept the revised terms.",
 ],
 },
 {
 heading: "Support",
 paragraphs: [
 "For terms, billing, or loader questions, join our Discord and open a ticket via the Support page. See also our Privacy Policy for how we handle site data.",
 ],
 },
 ],
 },
 support: {
 title: "Hunger Cheats Support",
 description:
 "Get Discord support for HUNGER loader errors, HWID Spoofer setup and checkout questions at hunger-cheats.org.",
 sections: [
 {
 heading: "Before you open a ticket",
 paragraphs: [
 "Check the status line on the homepage and in Discord #status, especially after a HUNGER update or HUNGER patch. If status is offline, wait for the new build instead of forcing an old loader.",
 "Download the loader only from your operator portal (linked in your order email). Do not run files from DMs, YouTube links, or forum attachments.",
 "Have your checkout order ID, Windows version (10 or 11), HUNGER client build, and a screenshot of the exact error ready. Redact unrelated personal info from screenshots when possible.",
 ],
 },
 {
 heading: "Loader and in-game issues",
 paragraphs: [
 "Start the loader before HUNGER, use the setup guide tier for your purchase, and test in the Practice or bot matches with conservative ESP ranges and aim-assist smoothing.",
 "If an Steam or Easy Anti-Cheat (EAC) error shows “failed to initialize,” read the Easy Anti-Cheat (EAC) errors guide on the blog first, many cases are driver or overlay conflicts, not a ban. Include whether the issue started right after a patch.",
 "For aimbot help or ESP tuning, say which game mode (extractions, PvP, PvP) and loadout you use. Staff can suggest portal presets; they cannot guarantee ban immunity.",
 ],
 },
 {
 heading: "HWID Spoofer and utilities",
 paragraphs: [
 "HWID tickets: note whether you are on a fresh Steam account, if Easy Anti-Cheat (EAC) flagged hardware, and whether you ran the compatibility scan from the spoofer guide. Follow cleanup steps before relaunching HUNGER.",
 "UGC tickets: describe ban type (Steam, Easy Anti-Cheat (EAC), online restriction) and what appeal steps you already tried. UGC tools organize cases, they do not automatically remove bans.",
 "Skin unlock tickets: confirm you purchased the skin changer utility and whether the issue is preview-only (client-side) versus a loader error.",
 ],
 },
 {
 heading: "Checkout and portal access",
 paragraphs: [
 "If payment succeeded but portal access is missing, wait a few minutes and check spam for the order email. Open a ticket with the order ID and the email used at checkout, do not share card numbers in Discord.",
 "Wrong tier purchased? Ask in a ticket before rebuying; staff may advise upgrade paths through the portal when available.",
 "Refund requests must match the criteria in our Terms of Sale (fault on our side on a supported setup with status online). Change-of-mind or ban-related refunds are not offered.",
 ],
 },
 {
 heading: "Buying help (pre-purchase)",
 paragraphs: [
 "Compare Lite and Pro on the products hub, read Lite vs Pro and the features guide, or search the FAQ for tier and ban-risk questions. Reviews on /reviews/ are grouped by product for Lite, Pro, spoofer, and UGC feedback.",
 "Utility shoppers: use the utilities comparison table for HWID Spoofer vs UGC vs skin unlock, then open the product page for screenshots and requirements before Get access.",
 ],
 },
 {
 heading: "What to expect from support",
 paragraphs: [
 "Tickets are answered in Discord when staff are online, peak times follow EU and US evenings. One ticket per issue keeps threads clear; bump only after 24 hours with new logs if nothing changed.",
 "We do not provide ban guarantees, account unbans, or instructions to evade GOOD FUN CORPORATION / HUNGER rules. We help with loader delivery, setup, and product behavior described on hunger-cheats.org.",
 ],
 },
 ],
 },
 },
 ui: {
 skipLink: "Skip to main content",
 browseCheats: "Get access",
 browseCheatsMobile: "Get access",
 homeAria: "Hunger Cheats home",
 checkoutAria: "Get access to Hunger Cheats",
 discordAria: "Join Hunger Cheats on Discord",
 menuOpen: "Open menu",
 menuClose: "Close menu",
 themeLight: "Switch to light mode",
 themeDark: "Switch to dark mode",
 },
};

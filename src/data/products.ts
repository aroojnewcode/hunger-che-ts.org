import { t } from "../i18n";
import { checkoutForSlug, checkoutPath } from "../config/checkout";
import type { IconName } from "../components/icons/types";
import { gameplayImages } from "./gameplayImages";
export interface ProductSlide {
 src: string;
 alt: string;
 caption: string;
 captionDesc: string;
}
export interface ProductOverview {
 title: string;
 paragraphs: string[];
}
export interface AcquisitionStep {
 num: string;
 title: string;
 desc: string;
}
export interface ProductAcquisition {
 title: string;
 steps: AcquisitionStep[];
}
export interface SystemRequirement {
 icon: IconName;
 text: string;
}
export interface ProductPage {
 slug: string;
 kind: "tier" | "utility";
 badge: string;
 category?: string;
 tier?: string;
 name: string;
 title: string;
 subtitle: string;
 desc: string;
 features: string[];
 more: number;
 variant?: "essential" | "popular" | "limited";
 buyUrl: string;
 images: ProductSlide[];
 overview: ProductOverview;
 acquisition: ProductAcquisition;
 goodToKnow: string;
 limitations: string;
 fullFeatures: string[];
 systemRequirements: SystemRequirement[];
 about?: { type: "h2" | "p"; text: string }[];
 body: { type: "h2" | "p"; text: string }[];
 relatedBlogSlugs: string[];
}
/** Guides paired with each product detail page */ export const productRelatedBlogSlugs: Record<
 string,
 string[]
> = {
 lite: ["esp", "mapOverlay", "loot", "lite-vs-pro"],
 pro: ["aimbot", "roles", "recoil", "bones", "fov"],
 "hwid-spoofer": [
 "hwid",
 "eac-error",
 "patch-day",
 "hunger-anti-cheat-undetected",
 ],
 ugc: ["eac-error", "hwid", "buy-guide"],
 "unlock-all": ["skins", "features", "stream-proof"],
};
const productBase = "/products/hunger-cheats/";
const defaultAcquisitionSteps: AcquisitionStep[] = [
 {
 num: "01",
 title: "Review current status",
 desc: "Check the status line on hunger-cheats.org and Discord #status before purchase, especially after a HUNGER patch or client update.",
 },
 {
 num: "02",
 title: "Choose your access tier",
 desc: "Select Lite or Pro Hunger Cheats, or the utility that matches your goal. Review the feature list before checkout via our checkout.",
 },
 {
 num: "03",
 title: "Contact the team",
 desc: "Open Discord and confirm availability, Steam platform, and payment details with your order email ready.",
 },
 {
 num: "04",
 title: "Follow guided setup",
 desc: "Use only the operator portal, patch loader, and setup guide. Test in open districts or a private session, load presets, then play extractions, PvP or PvP.",
 },
];
function acquisitionFor(productName: string): ProductAcquisition {
 return { title: `How to get ${productName}`, steps: defaultAcquisitionSteps };
}
const sharedGoodToKnow =
 "HUNGER and Easy Anti-Cheat (EAC) receive frequent updates, especially on major HUNGER patch days. Confirm module availability on the live status panel at hunger-cheats.org before you purchase or launch. Overlay behavior may differ between extractions, PvP, PvP and open districts after patches.";
const sharedLimitations =
 "Third-party software in HUNGER can violate Steam and HUNGER Terms of Service and lead to game bans, online bans or account action. You use this software at your own risk. Compatibility and availability can change after game, Easy Anti-Cheat (EAC), or Windows updates without notice.";
const wtSystemRequirements: SystemRequirement[] = [
 {
 icon: "reqWindows",
 text: "Supported 64-bit edition of Windows 10 or Windows 11.",
 },
 { icon: "reqSteam", text: "HUNGER via Steam with latest patches applied." },
 {
 icon: "reqSettings",
 text: "Administrator access for loader installation and patch updates.",
 },
 {
 icon: "reqWifi",
 text: "Stable internet connection for portal access and patch delivery.",
 },
 {
 icon: "reqCpu",
 text: "A system that meets HUNGER published hardware requirements.",
 },
];
type GalleryKey = keyof typeof galleryRaw;
const galleryRaw = {
 gpMapHack: {
 src: gameplayImages.mapOverlayIcon.src,
 alt: gameplayImages.mapOverlayIcon.alt,
 caption: gameplayImages.mapOverlayIcon.caption,
 captionDesc: gameplayImages.mapOverlayIcon.captionDesc,
 },
 gpScripts: {
 src: gameplayImages.aimbotFov.src,
 alt: gameplayImages.aimbotFov.alt,
 caption: gameplayImages.aimbotFov.caption,
 captionDesc: gameplayImages.aimbotFov.captionDesc,
 },
 gpZoomHack: {
 src: gameplayImages.espMapOverlay.src,
 alt: gameplayImages.espMapOverlay.alt,
 caption: gameplayImages.espMapOverlay.caption,
 captionDesc: gameplayImages.espMapOverlay.captionDesc,
 },
 gpSkinChanger: {
 src: gameplayImages.vehicleEsp.src,
 alt: gameplayImages.vehicleEsp.alt,
 caption: gameplayImages.vehicleEsp.caption,
 captionDesc: gameplayImages.vehicleEsp.captionDesc,
 },
 gpAutoKill: {
 src: gameplayImages.combatOverlay.src,
 alt: gameplayImages.combatOverlay.alt,
 caption: gameplayImages.combatOverlay.caption,
 captionDesc: gameplayImages.combatOverlay.captionDesc,
 },
 gpFarmBot: {
 src: gameplayImages.airEsp.src,
 alt: gameplayImages.airEsp.alt,
 caption: gameplayImages.airEsp.caption,
 captionDesc: gameplayImages.airEsp.captionDesc,
 },
 gpPlayerEsp: {
 src: gameplayImages.hackResults.src,
 alt: gameplayImages.hackResults.alt,
 caption: gameplayImages.hackResults.caption,
 captionDesc: gameplayImages.hackResults.captionDesc,
 },
 gpGroundEsp: {
 src: gameplayImages.groundEsp.src,
 alt: gameplayImages.groundEsp.alt,
 caption: gameplayImages.groundEsp.caption,
 captionDesc: gameplayImages.groundEsp.captionDesc,
 },
 gpMenuVisuals: {
 src: gameplayImages.menuVisuals.src,
 alt: gameplayImages.menuVisuals.alt,
 caption: gameplayImages.menuVisuals.caption,
 captionDesc: gameplayImages.menuVisuals.captionDesc,
 },
 gpMenuWorld: {
 src: gameplayImages.menuWorld.src,
 alt: gameplayImages.menuWorld.alt,
 caption: gameplayImages.menuWorld.caption,
 captionDesc: gameplayImages.menuWorld.captionDesc,
 },
 gpMenuAimbot: {
 src: gameplayImages.menuAimbot.src,
 alt: gameplayImages.menuAimbot.alt,
 caption: gameplayImages.menuAimbot.caption,
 captionDesc: gameplayImages.menuAimbot.captionDesc,
 },
 gpMenuMisc: {
 src: gameplayImages.menuMisc.src,
 alt: gameplayImages.menuMisc.alt,
 caption: gameplayImages.menuMisc.caption,
 captionDesc: gameplayImages.menuMisc.captionDesc,
 },
};
function slide(...keys: GalleryKey[]): ProductSlide[] {
 return keys.map((k) => {
 const item = galleryRaw[k];
 return {
 src: item.src,
 alt: item.alt,
 caption: item.caption,
 captionDesc: item.captionDesc,
 };
 });
}
function slugFromHref(href: string): string {
 const segment = href
 .replace(productBase, "")
 .replace(/^\//, "")
 .replace(/\/$/, "");
 return segment || "hunger-cheats";
}
const tierAbout: Record<string, ProductPage["about"]> = {
 lite: [
 {
 type: "p",
 text: "HUNGER Lite is built for players who want information first. In HUNGER, knowing where opponents, flank lurkers and open space are before you commit wins more duels than raw aim, Lite gives you that edge without aimbot automation.",
 },
 { type: "h2", text: "Low-profile by design" },
 {
 type: "p",
 text: "Lite skips aimbot and automation modules entirely. Your gameplay looks natural while player ESP, radar overlay and FOV changer keep you informed. Stream-proof mode hides overlays from OBS capture for content creators.",
 },
 ],
 pro: [
 {
 type: "p",
 text: "HUNGER Pro is the sweet spot for players who compete often. aimbot, aimbot help and recoil helpers help you win attacking duels without obvious snap patterns, when you tune smoothing and FOV using our portal presets.",
 },
 { type: "h2", text: "Match tools + awareness combined" },
 {
 type: "p",
 text: "Pro inherits every Lite module and adds aimbot, target selector, shot timing and position-aware profiles. You read the play before it develops and finish with settings that stay human at default values.",
 },
 ],
};
const tierBodies: Record<string, ProductPage["body"]> = {
 lite: [
 { type: "h2", text: "Included modules" },
 {
 type: "p",
 text: "Player ESP with distance and name tags, opponent positioning and stamina markers, AI and pressing-trigger highlights, radar overlay, FOV changer, and stream-safe overlay hiding. Config presets for extractions, PvP, PvP and open districts ship in the portal, load before you queue.",
 },
 { type: "h2", text: "Upgrade path" },
 {
 type: "p",
 text: "Lite license holders can upgrade to Pro through the portal without losing config backups. Compare tiers on the main product page before checkout via our checkout.",
 },
 ],
 pro: [
 { type: "h2", text: "aimbot help" },
 {
 type: "p",
 text: "aimbot, aimbot help and shot prediction with curve and power helpers, target selector and per-weapon profiles for rifle, SMG, shotgun and pistol. Smoothing and FOV limits keep shots natural in extraction and PvP. Start with portal presets, not max sliders.",
 },
 { type: "h2", text: "Recommended pairing" },
 {
 type: "p",
 text: "Pro is the most popular tier at hunger-cheats.org, enough combat assist for busy extraction and PvP queues. Pair with our aimbot guide in the blog before your first session.",
 },
 ],
};
const utilityBodies: Record<string, ProductPage["body"]> = {
 "hwid-spoofer": [
 { type: "h2", text: "When you need it" },
 {
 type: "p",
 text: "Use when fresh Steam accounts fail instantly on one PC but work elsewhere, classic hardware ban enforcement after an game ban action. Do not use for account-only bans; see [UGC](/products/hunger-cheats/ugc/) instead.",
 },
 { type: "h2", text: "Full workflow" },
 {
 type: "p",
 text: "Restore point, driver cleanup, spoof application, cold reboot, identifier verification, then conservative cheat profile before joining a match. Full checklist ships in the portal and in our HWID blog guide.",
 },
 ],
 ugc: [
 { type: "h2", text: "What UGC covers" },
 {
 type: "p",
 text: "UGC (Unban & Governance Control) is an appeal workspace for Steam restrictions, Easy Anti-Cheat (EAC) and online bans, trade holds and security flags. Build custom workflows, automate dispute steps and track case status from one dashboard, not a guaranteed unban service.",
 },
 { type: "h2", text: "Realistic expectations" },
 {
 type: "p",
 text: "Some game bans cannot be reversed. UGC organizes evidence and follow-ups for GOOD FUN CORPORATION review. Pair with [HWID Spoofer](/products/hunger-cheats/hwid-spoofer/) when hardware is flagged, or a new account when reputation is burned.",
 },
 ],
 "unlock-all": [
 { type: "h2", text: "Local preview only" },
 {
 type: "p",
 text: "Skins display on your client for testing and content creation. Other players in the match see your actual inventory, not preview skins.",
 },
 { type: "h2", text: "Standalone skin changer" },
 {
 type: "p",
 text: "Buy standalone here if you want cosmetic preview without Lite or Pro match-assist modules.",
 },
 ],
};
const productContent: Record<
 string,
 Pick<
 ProductPage,
 | "overview"
 | "images"
 | "fullFeatures"
 | "goodToKnow"
 | "limitations"
 | "systemRequirements"
 >
> = {
 lite: {
 images: slide("gpMenuVisuals", "gpPlayerEsp", "gpMapHack", "gpMenuWorld"),
 goodToKnow: sharedGoodToKnow,
 limitations: sharedLimitations,
 systemRequirements: wtSystemRequirements,
 fullFeatures: [
 "Player ESP & skeleton / box outlines",
 "Infected ESP & threat tags",
 "Loot, chest & crate ESP",
 "Extraction & objective markers",
 "2D radar map overlay",
 "Stream-proof menu (OBS safe)",
 "Distance readouts",
 "Team color filter",
 "Opponent pressure alerts",
 "FOV changer",
 "Story / live extractions preset config",
 "PvP / open districts preset config",
 "Cloud config backup",
 "Patch auto-updater",
 ],
 overview: {
 title: "Built around a clear HUNGER awareness workflow",
 paragraphs: [
 "HUNGER Lite is the awareness tier: player ESP, infected ESP, loot and chest markers, extraction highlights, and a 2D radar—plus stream-proof overlay when you record. Tune distance, filters, and colors in the private menu before you queue.",
 "No aimbot, triggerbot, or weapon mods on Lite. It is built for extractions and PvP reads with a smaller footprint. Every module is maintained on patch day at hunger-cheats.org.",
 ],
 },
 },
 pro: {
 images: slide("gpMenuAimbot", "gpScripts", "gpAutoKill", "gpPlayerEsp"),
 goodToKnow: sharedGoodToKnow,
 limitations: sharedLimitations,
 systemRequirements: wtSystemRequirements,
 fullFeatures: [
 "All Lite ESP, radar & infected modules",
 "Aimbot with bullet prediction",
 "Triggerbot & memory aim",
 "No recoil & no spread weapon mods",
 "Shot prediction & timing assist",
 "Target selector",
 "Position-specific profiles",
 "Recoil control assist helper",
 "FOV circle drawing",
 "Smoothing & delay tuning",
 "Silent-safe default presets",
 "Opponent press alerts",
 "open districts test profile",
 "Cloud config backup",
 "Patch auto-updater",
 "Discord operator support",
 ],
 overview: {
 title: "Built around a clear HUNGER match workflow",
 paragraphs: [
 "HUNGER Pro adds aimbot, bullet prediction, triggerbot, and no recoil / no spread weapon mods on top of every Lite ESP module. Smoothing, FOV, and bone profiles live in one private menu tab—start with portal presets for extraction runs, not max sliders.",
 "Pro is the default buy for players who want combat help and the full vision stack (player, infected, loot, chest, and 2D radar). Check loader status after EAC updates before you launch.",
 ],
 },
 },
 "hwid-spoofer": {
 images: slide("gpMenuVisuals", "gpGroundEsp", "gpMenuMisc"),
 goodToKnow:
 "Run the compatibility scan in the portal before spoofing. Create a Windows restore point first. Verify identifiers changed after a cold reboot before launching HUNGER.",
 limitations:
 "Spoofing does not help account-only bans. Never stack two spoof tools. Shared or work PCs may not be suitable. You accept all risk from driver-level changes.",
 systemRequirements: [
 {
 icon: "reqWindows",
 text: "Windows 10 or 11 64-bit with administrator access.",
 },
 {
 icon: "reqRestorePoint",
 text: "Ability to create a system restore point before running.",
 },
 {
 icon: "reqShieldGuide",
 text: "Follow the portal setup guide before launching HUNGER after spoofing.",
 },
 {
 icon: "reqWifi",
 text: "Stable connection for portal verification tools.",
 },
 ],
 fullFeatures: [
 "Disk serial profile tools",
 "MAC address rotation",
 "Restore point checklist",
 "Compatibility scan",
 "Driver conflict detection",
 "Post-spoof verification",
 "Identifier diff report",
 "Cold reboot guide",
 "Portal step-by-step workflow",
 "Discord recovery support",
 ],
 overview: {
 title: "Built around a clear hardware recovery workflow",
 paragraphs: [
 "This HUNGER HWID spoofer helps players recover when Easy Anti-Cheat (EAC) flags PC hardware but the Steam account is still clean. Disk and MAC profile tools ship with a restore-point checklist, compatibility scan, and post-spoof verification steps.",
 "Use this path when fresh accounts fail instantly on one machine but work elsewhere, not for account-only bans. After spoofing, load a conservative cheat profile from hunger-cheats.org before joining a match.",
 ],
 },
 },
 ugc: {
 images: slide("gpMenuVisuals", "gpPlayerEsp", "gpGroundEsp"),
 goodToKnow:
 "Gather order email, platform account details and restriction screenshots before opening a ticket. UGC structures appeals, it does not bypass platform review.",
 limitations:
 "UGC does not guarantee account restoration. Results vary by case type. Permanent game bans may require a new account path instead of appeal.",
 systemRequirements: [
 {
 icon: "reqMailOrder",
 text: "Order email used at checkout on hunger-cheats.org.",
 },
 {
 icon: "reqShieldAccount",
 text: "Account details and ban or restriction notification if available.",
 },
 {
 icon: "reqWifiPortal",
 text: "Internet access for Discord support and case dashboard.",
 },
 ],
 fullFeatures: [
 "Custom appeal workflows",
 "Restriction dispute automation",
 "Case documentation templates",
 "Status tracking dashboard",
 "Identity verification guide",
 "Evidence upload structure",
 "Timeline tracker",
 "Follow-up response templates",
 "Multi-platform support",
 ],
 overview: {
 title: "Built around account recovery and appeal workflows",
 paragraphs: [
 "UGC (Unban & Governance Control) is our HUNGER account recovery workspace, structured appeal workflows for Steam holds, game ban actions and platform restrictions, not instant unban guarantees.",
 "Build custom dispute paths, track case status and rebuild your presence with smart restriction-management tools. Support walks you through each step via Discord when you need hands-on help.",
 ],
 },
 },
 "unlock-all": {
 images: slide("gpSkinChanger", "gpMenuVisuals", "gpPlayerEsp"),
 goodToKnow:
 "Unlock All previews skins locally on your client. Other players in the match see your real inventory, not preview skins.",
 limitations:
 "Local preview only, does not modify Steam inventory or store state. Other players cannot see previewed kits, accessories or emotes.",
 systemRequirements: wtSystemRequirements,
 fullFeatures: [
 "Skin swap",
 "Default & alternate skin preview",
 "Training dummy & preview skins",
 "Emote & accessory preview",
 "Map & HUD theme",
 "HUD & overlay theme",
 "Skin search & catalog",
 "Favorites list",
 "Squad loadout export",
 ],
 overview: {
 title: "Built around a local cosmetic preview workflow",
 paragraphs: [
 "This skin unlock / Unlock All utility lets you browse character skins and cosmetics locally in HUNGER, searchable catalog, favorites, and squad loadout export without modifying live Steam purchases.",
 "Skins display on your client for testing and content creation. Other players see your actual inventory, not preview skins. Available standalone for cosmetic preview without match-assist modules.",
 ],
 },
 },
};
function buildTierPages(): ProductPage[] {
 return t.cheats.items.map((cheat) => {
 const slug = slugFromHref(cheat.href);
 const content = productContent[slug];
 const displayName =
 cheat.name === "Lite" ? "HUNGER Lite" : "HUNGER Pro";
 return {
 slug,
 kind: "tier",
 badge: cheat.badge,
 tier: cheat.tier,
 name: cheat.name,
 title: cheat.title,
 subtitle: cheat.desc,
 desc: cheat.desc,
 features: cheat.features,
 more: cheat.more,
 variant: cheat.variant,
 buyUrl: checkoutForSlug(slug),
 images: content.images,
 overview: content.overview,
 acquisition: acquisitionFor(displayName),
 goodToKnow: content.goodToKnow,
 limitations: content.limitations,
 fullFeatures: content.fullFeatures,
 systemRequirements: content.systemRequirements,
 about: tierAbout[slug],
 body: tierBodies[slug] ?? [],
 relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
 };
 });
}
function buildUtilityPages(): ProductPage[] {
 return t.products.items
 .filter((p) => p.href !== productBase)
 .map((product) => {
 const slug = slugFromHref(product.href);
 const content = productContent[slug];
 return {
 slug,
 kind: "utility",
 badge: product.badge,
 category: product.category,
 name: product.title,
 title: product.title,
 subtitle: product.subtitle,
 desc: product.desc,
 features: product.features,
 more: product.more,
 buyUrl: checkoutForSlug(slug),
 images: content.images,
 overview: content.overview,
 acquisition: acquisitionFor(product.title),
 goodToKnow: content.goodToKnow,
 limitations: content.limitations,
 fullFeatures: content.fullFeatures,
 systemRequirements: content.systemRequirements,
 body: utilityBodies[slug] ?? [],
 relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
 };
 });
}
export const productPages: ProductPage[] = [
 ...buildTierPages(),
 ...buildUtilityPages(),
];
export const cheatPages = productPages.filter((p) => p.kind === "tier");
/** Indexable product detail pages, tiers + utilities. */ export const CATALOG_SLUGS = [
 "lite",
 "pro",
 "unlock-all",
 "hwid-spoofer",
 "ugc",
] as const;
export type CatalogSlug = (typeof CATALOG_SLUGS)[number];
export const catalogProducts: ProductPage[] = CATALOG_SLUGS.map((slug) => {
 const page = productPages.find((p) => p.slug === slug);
 if (!page) throw new Error(`Missing catalog product: ${slug}`);
 return page;
});
/** Homepage / hub shop cards. */ export interface ShopCard {
 id: "lite" | "pro" | "skin-changer" | "hwid-spoofer" | "ugc" | "cloud-dma";
 eyebrow: string;
 title: string;
 desc: string;
 /** Product detail page (Details link). Never a /go/ checkout hop. */
 href: string;
 buyUrl: string;
 buyLabel: string;
 accent?: "popular" | "utility";
}
const liteHref = `${productBase}lite/`;
const proHref = `${productBase}pro/`;
const skinHref = `${productBase}unlock-all/`;
export const shopCards: ShopCard[] = [
 {
 id: "lite",
 eyebrow: "Awareness",
 title: "Lite",
 desc: "Player ESP, infected ESP, loot visibility, and stream-friendly overlay—no aimbot.",
 href: liteHref,
 buyUrl: checkoutPath("hungerCheats"),
 buyLabel: "Get access",
 },
 {
 id: "pro",
 eyebrow: "Aim assist",
 title: "Pro",
 desc: "Aimbot, triggerbot, bullet prediction, and no recoil on top of full Lite ESP.",
 href: proHref,
 buyUrl: checkoutPath("hungerCheats"),
 buyLabel: "Get access",
 accent: "popular",
 },
 {
 id: "skin-changer",
 eyebrow: "Cosmetics",
 title: "Skin Changer",
 desc: "Preview skins and menu cosmetics locally on your client before you commit.",
 href: skinHref,
 buyUrl: checkoutPath("skinChanger"),
 buyLabel: "Get Skin Changer",
 accent: "utility",
 },
 {
 id: "hwid-spoofer",
 eyebrow: "System utility",
 title: "Spoofer",
 desc: "HWID reset after an Easy Anti-Cheat flag—one free reset with main licenses.",
 href: `${productBase}hwid-spoofer/`,
 buyUrl: checkoutPath("hwidSpoofer"),
 buyLabel: "Get Spoofer",
 accent: "utility",
 },
 {
 id: "ugc",
 eyebrow: "Account recovery",
 title: "UGC",
 desc: "Appeal workflows and case notes when Steam or EAC locks your access.",
 href: `${productBase}ugc/`,
 buyUrl: checkoutPath("ugc"),
 buyLabel: "Get UGC",
 accent: "utility",
 },
 {
 id: "cloud-dma",
 eyebrow: "Hardware bridge",
 title: "Cloud DMA",
 desc: "Cloud DMA add-on if you run external hardware routing with Hunger Cheats.",
 href: `${productBase}utilities/`,
 buyUrl: checkoutPath("cloudDma"),
 buyLabel: "Get Cloud DMA",
 accent: "utility",
 },
];
/** Legacy detail pages kept for redirects/deep links, noindex + out of sitemap. */ export function isCatalogProductSlug(
 slug: string,
): slug is CatalogSlug {
 return (CATALOG_SLUGS as readonly string[]).includes(slug);
}
export function getProductPage(slug: string) {
 return productPages.find((p) => p.slug === slug);
}
export function getCheatPage(slug: string) {
 return cheatPages.find((p) => p.slug === slug);
}
/** Indexable product detail slugs only, legacy Lite/Pro/Unlock All redirect away. */ export function getAllProductSlugs() {
 return productPages
 .map((p) => p.slug)
 .filter((slug) => isCatalogProductSlug(slug));
}
export function getAllCheatSlugs() {
 return cheatPages.map((p) => p.slug);
}
const cheatsHubSlides = slide("gpMenuVisuals", "gpScripts", "gpAutoKill");
export const heroSlides = slide(
 "gpMenuVisuals",
 "gpMenuAimbot",
 "gpScripts",
 "gpAutoKill",
 "gpPlayerEsp",
 "gpFarmBot",
 "gpSkinChanger",
);
export const productHub = {
 path: productBase,
 title: t.products.title,
 subtitle: t.products.subtitle,
 description:
 "HUNGER cheats for Steam PC: Lite ESP or Pro aimbot. Partner checkout: about $35 for 30 days or $150 lifetime (prices on payment page). Confirm live status before you buy.",
 buyUrl: checkoutPath("hungerCheats"),
};

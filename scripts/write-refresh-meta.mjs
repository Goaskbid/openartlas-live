import fs from "node:fs/promises";
import crypto from "node:crypto";

const dataPath = await exists("public/data/venues.generated.json") ? "public/data/venues.generated.json" : "public/data/venues.seed.json";
const raw = await fs.readFile(dataPath, "utf8");
const data = JSON.parse(raw);
const venues = Array.isArray(data.venues) ? data.venues : [];
const unique = xs => [...new Set(xs.filter(Boolean))];
const hasHours = v => v.weeklyHours && typeof v.weeklyHours === "object" && Object.keys(v.weeklyHours).length > 0 && v.hoursUnknown !== true;
const hasImage = v => Boolean(v.image?.url || v.image || (v.masterWorks || []).some(g => (g.works || []).some(w => w.imageUrl || w.thumbnail || w.image?.url)) || (v.spotlightWorks || []).some(w => w.imageUrl || w.thumbnail || w.image?.url));
const hasPrice = v => Array.isArray(v.priceRules) && v.priceRules.length || v.priceText || v.admissionText || v.ticketText;
const hasFree = v => (v.priceRules || []).some(r => /free|fee=no|gratis|pay what you wish|first sunday|wednesday/i.test([r.type, r.label, r.scope].join(" ")));
const hasWorks = v => (v.masterWorks || []).some(g => (g.works || []).length) || (v.spotlightWorks || []).length;
const isUnesco = v => (v.categories || []).includes('unesco') || (v.tags || []).some(t => /unesco|world heritage/i.test(String(t))) || /unesco world heritage/i.test([v.summary, v.teaser].filter(Boolean).join(' '));
const isPopular = v => isUnesco(v) || Number(v.prominence || 0) >= 86 || (v.tags || []).some(t => /popular|world.class|iconic|must-see|major/i.test(String(t)));
const hasContact = v => Boolean(v.contact?.phone || v.contact?.email || v.contact?.contactUrl || v.phone || v.email);
const hasSocial = v => Boolean(v.social && Object.values(v.social).some(Boolean));
const meta = {
  product: "openARTlas.com",
  version: data.version || "30.0.0",
  generatedAt: new Date().toISOString(),
  sourceRun: process.env.GITHUB_ACTIONS ? "GitHub Actions scheduled refresh" : "local build",
  dataPath,
  commit: process.env.GITHUB_SHA || "",
  counts: {
    venues: venues.length,
    cities: unique(venues.map(v => [v.city, v.country].filter(Boolean).join(", "))).length,
    countries: unique(venues.map(v => v.country)).length,
    images: venues.filter(hasImage).length,
    hours: venues.filter(hasHours).length,
    prices: venues.filter(hasPrice).length,
    freeRules: venues.filter(hasFree).length,
    galleries: venues.filter(v => (v.categories || []).includes("gallery") || /gallery|galerie/i.test(v.title || "")).length,
    artworkShelves: venues.filter(hasWorks).length,
    freeEventVenues: venues.filter(v => Array.isArray(v.freeEvents) && v.freeEvents.length).length,
    unescoSites: venues.filter(isUnesco).length,
    popularTags: venues.filter(isPopular).length,
    contacts: venues.filter(hasContact).length,
    socialLinks: venues.filter(hasSocial).length,
    officialLinks: venues.filter(v => /^https?:\/\//i.test(v.officialSite || "")).length,
    sourceLinks: venues.filter(v => (v.sourceLinks || []).some(x => /^https?:\/\//i.test(x))).length,
    cultureGuides: Array.isArray(data.artistGuides) ? data.artistGuides.length : 0,
    launchRatings: Object.keys((await safeJson("public/data/ratings.imported.json"))?.ratings || {}).length
  },
  files: {
    venuesSha256: crypto.createHash("sha256").update(raw).digest("hex").slice(0, 16)
  }
};
await fs.writeFile("public/data/refresh-meta.json", JSON.stringify(meta, null, 2) + "\n", "utf8");
console.log(`wrote refresh metadata for ${venues.length} venues`);

async function exists(path) {
  try { await fs.access(path); return true; } catch { return false; }
}

async function safeJson(path) { try { return JSON.parse(await fs.readFile(path, "utf8")); } catch { return null; } }

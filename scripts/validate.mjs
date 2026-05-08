import fs from "node:fs/promises";

const dataPath = await exists("public/data/venues.generated.json") ? "public/data/venues.generated.json" : "public/data/venues.seed.json";
const raw = JSON.parse(await fs.readFile(dataPath, "utf8"));
const venues = raw.venues || [];
const ids = new Set();
const errors = [];
const bannedGuideNames = ['adolf hitler','joseph stalin','benito mussolini','vladimir lenin','fidel castro','che guevara','mao zedong','ho chi minh','richard wagner','werner heisenberg','martin heidegger'];
const norm = x => String(x || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
for (const g of raw.artistGuides || []) {
  if (bannedGuideNames.includes(norm(g.name))) errors.push(`banned public guide present: ${g.name}`);
}
for (const venue of venues) {
  if (!venue.id) errors.push(`missing id: ${venue.title}`);
  if (ids.has(venue.id)) errors.push(`duplicate id: ${venue.id}`);
  ids.add(venue.id);
  if (!venue.title || !venue.city || !venue.country) errors.push(`missing title/city/country: ${venue.id}`);
  if (typeof venue.lat !== "number" || typeof venue.lon !== "number") errors.push(`missing coordinates: ${venue.id}`);
  if (!Array.isArray(venue.categories) || !venue.categories.length) errors.push(`missing categories: ${venue.id}`);
  for (const rule of venue.priceRules || []) {
    if (!rule.type || !rule.source) errors.push(`bad price rule source/type: ${venue.id}`);
    if (rule.type === "weekly" && !Array.isArray(rule.dayOfWeek)) errors.push(`weekly dayOfWeek must be array: ${venue.id}`);
    if (rule.type === "monthly" && (!Array.isArray(rule.dayOfWeek) && typeof rule.dayOfWeek !== "number" || !rule.ordinal)) errors.push(`monthly rule incomplete: ${venue.id}`);
  }
}
if (venues.length < 100) errors.push(`coverage too small: ${venues.length}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`validated ${venues.length} venues`);

async function exists(path) { try { await fs.access(path); return true; } catch { return false; } }

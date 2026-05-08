import fs from "node:fs/promises";

const OUT = "public/data/ratings.imported.json";
const AUDIT = "public/data/ratings.audit.private.json";
const DATA = "public/data/venues.generated.json";
const LIMIT = Math.max(0, Number(process.env.OPENARTLAS_RATING_IMPORT_LIMIT || 150));
const PRIVATE_FEED = process.env.OPENARTLAS_EXTERNAL_RATINGS_URL || "";
const GOOGLE_KEY = process.env.OPENARTLAS_GOOGLE_PLACES_API_KEY || "";
const TRIPADVISOR_KEY = process.env.OPENARTLAS_TRIPADVISOR_API_KEY || "";

const output = await loadExisting();
output.product = "openARTlas.com";
output.version = "32.0.0";
output.updatedAt = new Date().toISOString();
output.ratings = output.ratings || {};
const audit = { product: "openARTlas.com", version: "32.0.0", updatedAt: output.updatedAt, note: "Private audit file. Public UI displays only openARTlas score.", privateAudit: [] };

if (PRIVATE_FEED) await importPrivateFeed(PRIVATE_FEED);
if (GOOGLE_KEY || TRIPADVISOR_KEY) await importProviderSignals();

await fs.writeFile(OUT, JSON.stringify(publicOutput(output), null, 2) + "\n", "utf8");
await fs.writeFile(AUDIT, JSON.stringify(audit, null, 2) + "\n", "utf8");
console.log(`wrote ${Object.keys(output.ratings).length} openARTlas rating rows`);

async function loadExisting() {
  try {
    const raw = JSON.parse(await fs.readFile(OUT, "utf8"));
    const ratings = raw.ratings || {};
    if (Array.isArray(ratings)) {
      const map = {};
      for (const row of ratings) {
        const id = row.venueId || row.id;
        const rating = Number(row.rating || row.score || row.average);
        if (id && Number.isFinite(rating)) map[id] = { rating: clamp(rating), count: Number(row.count || 0), updatedAt: row.updatedAt || raw.updatedAt || "" };
      }
      raw.ratings = map;
    }
    return raw;
  } catch (_) {
    return { ratings: {} };
  }
}
async function importPrivateFeed(url) {
  try {
    const res = await fetch(url, { headers: { "user-agent": "openARTlas ratings import/32.0" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    normalizeRows(json, "approved-private-feed", url);
  } catch (err) {
    console.warn(`rating feed skipped: ${err.message}`);
  }
}
async function importProviderSignals() {
  let venues = [];
  try { venues = JSON.parse(await fs.readFile(DATA, "utf8")).venues || []; } catch (_) {}
  venues = venues.filter(v => v && v.id && v.title && v.city).slice(0, LIMIT || venues.length);
  for (const v of venues) {
    const rows = [];
    if (GOOGLE_KEY) { const g = await googleRating(v).catch(() => null); if (g) rows.push(g); }
    if (TRIPADVISOR_KEY) { const t = await tripadvisorRating(v).catch(() => null); if (t) rows.push(t); }
    if (!rows.length) continue;
    const total = rows.reduce((a, r) => a + r.rating * Math.max(1, r.count || 1), 0);
    const weight = rows.reduce((a, r) => a + Math.max(1, r.count || 1), 0);
    upsert(v.id, total / weight, weight, "provider-api", { providers: rows.map(r => r.provider), venue: v.title });
    await sleep(120);
  }
}
async function googleRating(v) {
  const body = { textQuery: `${v.title}, ${v.city}, ${v.country || ""}`.trim(), maxResultCount: 1 };
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": GOOGLE_KEY, "x-goog-fieldmask": "places.id,places.displayName,places.rating,places.userRatingCount" },
    body: JSON.stringify(body)
  });
  if (!res.ok) return null;
  const place = (await res.json()).places?.[0];
  const rating = Number(place?.rating || 0);
  const count = Number(place?.userRatingCount || 0);
  if (!rating) return null;
  return { provider: "google-places", rating, count, providerId: place.id || "" };
}
async function tripadvisorRating(v) {
  const q = encodeURIComponent(`${v.title} ${v.city}`);
  const search = await fetch(`https://api.content.tripadvisor.com/api/v1/location/search?key=${encodeURIComponent(TRIPADVISOR_KEY)}&searchQuery=${q}&category=attractions&language=en`);
  if (!search.ok) return null;
  const loc = (await search.json()).data?.[0];
  if (!loc?.location_id) return null;
  const details = await fetch(`https://api.content.tripadvisor.com/api/v1/location/${encodeURIComponent(loc.location_id)}/details?key=${encodeURIComponent(TRIPADVISOR_KEY)}&language=en&currency=USD`);
  if (!details.ok) return null;
  const d = await details.json();
  const rating = Number(d.rating || 0);
  const count = Number(d.num_reviews || d.review_rating_count || 0);
  if (!rating) return null;
  return { provider: "tripadvisor-content-api", rating, count, providerId: loc.location_id };
}
function normalizeRows(input, source, sourceUrl) {
  const rows = Array.isArray(input) ? input : Array.isArray(input?.ratings) ? input.ratings : Object.entries(input?.ratings || {}).map(([id, value]) => ({ id, ...(typeof value === "object" ? value : { rating: value }) }));
  for (const row of rows) {
    const id = String(row.id || row.venueId || "").trim();
    const rating = Number(row.rating || row.score || row.average);
    const count = Number(row.count || row.reviews || row.votes || 0);
    if (!id || !Number.isFinite(rating) || rating <= 0) continue;
    upsert(id, rating, count, source, { sourceUrl, rawSource: row.source || input.source || "" });
  }
}
function upsert(id, rating, count, source, details) {
  output.ratings[id] = { rating: clamp(rating), count: Math.max(0, Math.round(Number(count) || 0)), updatedAt: new Date().toISOString() };
  audit.privateAudit.push({ id, source, ...details, importedAt: new Date().toISOString() });
}
function publicOutput(x) { return { product: x.product, version: x.version, updatedAt: x.updatedAt, ratings: x.ratings }; }
function clamp(x) { return Math.round(Math.max(0, Math.min(5, Number(x))) * 100) / 100; }
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

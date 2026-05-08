import fs from "node:fs/promises";
import { fetchWikidataVenuesNearCity } from "./connectors/wikidata.mjs";
import { fetchOverpassVenuesNearCity } from "./connectors/overpass.mjs";
import { slug, uniqueBy, sourceSearchLinks } from "./connectors/normalize.mjs";

const seedPath = "public/data/venues.seed.json";
const outPath = "public/data/venues.generated.json";
const citiesPath = "config/cities.json";
const seed = JSON.parse(await fs.readFile(seedPath, "utf8"));
const cities = JSON.parse(await fs.readFile(citiesPath, "utf8")).cities || [];
const existing = seed.venues || [];
const discovered = [];
const maxCities = Number(process.env.OPENARTLAS_REFRESH_CITY_LIMIT || 20);
const importOsmMuseums = process.env.OPENARTLAS_IMPORT_OSM_MUSEUMS !== "0";
const maxOsmMuseums = Number(process.env.OPENARTLAS_OSM_MUSEUM_LIMIT || 12000);

for (const city of cities.slice(0, maxCities)) {
  try {
    const [wikidata, overpass] = await Promise.allSettled([
      fetchWikidataVenuesNearCity(city),
      fetchOverpassVenuesNearCity(city)
    ]);
    if (wikidata.status === "fulfilled") discovered.push(...wikidata.value.map(item => fromWikidata(item, city)));
    if (overpass.status === "fulfilled") discovered.push(...overpass.value.map(item => fromOverpass(item, city)));
  } catch (err) {
    console.warn(`refresh skipped ${city.city}: ${err.message}`);
  }
}

if (importOsmMuseums) {
  try {
    const osm = await fetchOsmMuseumIndex(maxOsmMuseums);
    discovered.push(...osm);
    console.log(`imported ${osm.length} OSM museum index records`);
  } catch (err) {
    console.warn(`OSM museum index import skipped: ${err.message}`);
  }
}

const merged = uniqueBy([...existing, ...discovered.filter(Boolean)], venue => venue.id);
const out = {
  ...seed,
  updatedAt: new Date().toISOString(),
  version: `${seed.version || "5.0.0"}-generated`,
  venues: merged
};
await fs.writeFile(outPath, JSON.stringify(out, null, 2), "utf8");
console.log(`wrote ${merged.length} venues to ${outPath}`);

function fromWikidata(item, city) {
  const b = item.binding;
  const title = b.itemLabel?.value;
  const coord = b.coord?.value;
  if (!title || !coord) return null;
  const match = coord.match(/Point\(([-0-9.]+) ([-0-9.]+)\)/);
  if (!match) return null;
  const lon = Number(match[1]);
  const lat = Number(match[2]);
  return {
    id: slug(`${title}-${city.city}`),
    title,
    city: city.city,
    country: city.country,
    region: city.region,
    address: `${city.city}, ${city.country}`,
    lat,
    lon,
    categories: classify(`${b.instanceLabel?.value || ""} ${title}`),
    eras: ["public"],
    artists: [],
    prominence: 42,
    confidence: 0.48,
    summary: `${title} was discovered from Wikidata during scheduled refresh. Pricing, free windows, and exhibitions need official verification.`,
    officialSite: b.official?.value || "",
    image: b.image?.value ? { url: b.image.value, credit: "Wikidata image reference", license: "Verify image license before reuse", sourceUrl: b.item.value } : null,
    weeklyHours: {},
    hoursUnknown: true,
    closedDates: [],
    closureWindows: [],
    priceRules: [],
    exhibitions: [],
    spotlightWorks: [],
    sourceLinks: [b.item.value, b.official?.value, ...sourceSearchLinks(title, city.city, city.country)].filter(Boolean)
  };
}

function fromOverpass(item, city) {
  const e = item.element;
  const tags = e.tags || {};
  const title = tags.name || tags["name:en"];
  const lat = e.lat ?? e.center?.lat;
  const lon = e.lon ?? e.center?.lon;
  if (!title || lat == null || lon == null) return null;
  const categories = classify(`${tags.tourism || ""} ${tags.historic || ""} ${tags.leisure || ""} ${tags.amenity || ""} ${tags.building || ""}`);
  const source = `https://www.openstreetmap.org/${e.type}/${e.id}`;
  const freePublic = tags.fee === "no" || categories.some(c => ["park", "public-space", "public-art", "memorial", "viewpoint"].includes(c));
  return {
    id: `osm-${e.type}-${e.id}`,
    title,
    city: city.city,
    country: city.country,
    region: city.region,
    address: [tags["addr:housenumber"], tags["addr:street"], city.city, city.country].filter(Boolean).join(" "),
    lat,
    lon,
    categories,
    eras: ["public"],
    artists: [],
    prominence: 38,
    confidence: freePublic ? 0.52 : 0.44,
    summary: `${title} was discovered from OpenStreetMap. Pricing and hours need official verification unless OSM marks fee=no or the place is public access.`,
    officialSite: tags.website || tags.url || tags["contact:website"] || "",
    contact: contactFromTags(tags),
    social: socialFromTags(tags),
    weeklyHours: freePublic ? alwaysHours() : {},
    hoursUnknown: !freePublic,
    closedDates: [],
    closureWindows: [],
    priceRules: freePublic ? [{ type: "always", audiences: ["all"], label: tags.fee === "no" ? "OSM marks this as fee=no" : "Likely free public access", scope: "public access", source, confidence: tags.fee === "no" ? 0.62 : 0.42 }] : [],
    exhibitions: [],
    spotlightWorks: [],
    sourceLinks: [source, tags.website || tags.url, ...sourceSearchLinks(title, city.city, city.country)].filter(Boolean)
  };
}

async function fetchOsmMuseumIndex(limit) {
  const url = "https://raw.githubusercontent.com/brannondorsey/osm-museums/master/data/all-museums.csv";
  const res = await fetch(url, { headers: { "User-Agent": "openARTlasAtlas/6.0 (GitHub Actions refresh)" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  const rows = parseCsv(text);
  const header = rows.shift().map(h => h.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_"));
  const get = (row, name) => row[header.indexOf(name)] || "";
  const out = [];
  for (const row of rows) {
    const title = get(row, "name") || get(row, "name_en") || get(row, "int_name") || get(row, "old_name");
    const country = normalizeCountry(get(row, "country") || "Unknown country");
    const city = get(row, "city") || "Unknown city";
    const lat = Number(get(row, "lat"));
    const lon = Number(get(row, "long"));
    if (!title || !Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const website = fixUrl(get(row, "website"));
    const desc = get(row, "description");
    out.push({
      id: `osm-museum-index-${slug(`${title}-${city}-${country}-${lat}-${lon}`)}`,
      title,
      city,
      country,
      region: regionForCountry(country),
      address: `${city}, ${country}`,
      lat,
      lon,
      categories: classify(`${title} ${desc} museum`),
      eras: ["modern"],
      artists: [],
      prominence: museumProminence(title),
      confidence: 0.38,
      summary: desc || "Museum point imported from a global OpenStreetMap museum index. Verify current status, hours, tickets, and exhibitions before travel.",
      officialSite: website,
      bookingUrl: website,
      weeklyHours: {},
      hoursUnknown: true,
      closedDates: [],
      closureWindows: [],
      priceRules: [],
      exhibitions: [],
      spotlightWorks: [],
      sourceLinks: [url, website, ...sourceSearchLinks(title, city, country)].filter(Boolean),
      tags: ["osm-museum-index", "scale-mode"]
    });
    if (out.length >= limit) break;
  }
  return out;
}
function contactFromTags(tags) {
  const out = {};
  const phone = tags.phone || tags["contact:phone"] || tags.telephone;
  const email = tags.email || tags["contact:email"];
  const contactUrl = tags["contact:website"] || tags.website || tags.url;
  if (phone) out.phone = phone;
  if (email) out.email = email;
  if (contactUrl) out.contactUrl = fixUrl(contactUrl);
  return out;
}
function socialFromTags(tags) {
  const out = {};
  const pairs = { instagram: tags.instagram || tags["contact:instagram"], facebook: tags.facebook || tags["contact:facebook"], youtube: tags.youtube || tags["contact:youtube"], linkedin: tags.linkedin || tags["contact:linkedin"], x: tags.twitter || tags["contact:twitter"] };
  for (const [k, v] of Object.entries(pairs)) {
    const url = socialUrl(k, v);
    if (url) out[k] = url;
  }
  return out;
}
function socialUrl(kind, value) {
  const x = String(value || "").trim();
  if (!x) return "";
  if (/^https?:\/\//i.test(x)) return x;
  const clean = x.replace(/^@/, "");
  if (kind === "instagram") return `https://www.instagram.com/${clean.replace(/^instagram\.com\//, "")}`;
  if (kind === "facebook") return `https://www.facebook.com/${clean.replace(/^facebook\.com\//, "")}`;
  if (kind === "youtube") return `https://www.youtube.com/${clean.replace(/^youtube\.com\//, "")}`;
  if (kind === "linkedin") return `https://www.linkedin.com/company/${clean.replace(/^linkedin\.com\/company\//, "")}`;
  if (kind === "x") return `https://x.com/${clean.replace(/^x\.com\//, "").replace(/^twitter\.com\//, "")}`;
  return "";
}
function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += ch;
    } else {
      if (ch === '"') q = true;
      else if (ch === ',') { row.push(cell); cell = ""; }
      else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (ch !== '\r') cell += ch;
    }
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim()));
}
function fixUrl(u) { const x = String(u || "").trim(); if (!x) return ""; return /^https?:\/\//i.test(x) ? x : `https://${x}`; }
function normalizeCountry(c) { const m = { "United States of America": "United States", "USA": "United States", "UK": "United Kingdom", "Korea, Republic of": "South Korea", "Korea, Democratic People's Republic of": "North Korea", "Viet Nam": "Vietnam", "Czech Republic": "Czechia", "Macao": "Macao" }; return m[c] || c; }
function regionForCountry(c) { const europe = new Set(["Austria","Belgium","Croatia","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Ireland","Italy","Latvia","Lithuania","Luxembourg","Netherlands","Norway","Poland","Portugal","Romania","Slovakia","Slovenia","Spain","Sweden","Switzerland","United Kingdom","Vatican City","Iceland","Malta"]); const na = new Set(["Canada","Mexico","United States"]); const apac = new Set(["Cambodia","China","Hong Kong","India","Indonesia","Japan","Macao","Macau","Malaysia","Philippines","Singapore","South Korea","Taiwan","Thailand","Vietnam"]); const anz = new Set(["Australia","New Zealand"]); if (europe.has(c)) return "europe"; if (na.has(c)) return "north-america"; if (apac.has(c)) return "apac"; if (anz.has(c)) return "anz"; return "west"; }
function museumProminence(title) { const s = String(title).toLowerCase(); let p = 40; if (/national|royal|metropolitan|modern|contemporary|picasso|van gogh|louvre|british|guggenheim|tate|rijks|uffizi|smithsonian/.test(s)) p += 18; if (/museum|musee|museo|kunst/.test(s)) p += 6; return Math.min(82, p); }

function classify(text) {
  const s = String(text).toLowerCase();
  const cats = new Set();
  if (/museum/.test(s)) cats.add("museum");
  if (/gallery|artwork|arts|theatre/.test(s)) cats.add("art");
  if (/historic|castle|monument|memorial|archaeological/.test(s)) cats.add(/memorial/.test(s) ? "memorial" : "history");
  if (/park/.test(s)) cats.add("park");
  if (/garden/.test(s)) cats.add("garden");
  if (/stadium/.test(s)) cats.add("stadium");
  if (/theme_park|theme park/.test(s)) cats.add("theme-park");
  if (/library/.test(s)) cats.add("library");
  if (!cats.size) cats.add("public-space");
  return [...cats];
}
function alwaysHours() {
  return { "0": [["00:00", "23:59"]], "1": [["00:00", "23:59"]], "2": [["00:00", "23:59"]], "3": [["00:00", "23:59"]], "4": [["00:00", "23:59"]], "5": [["00:00", "23:59"]], "6": [["00:00", "23:59"]] };
}

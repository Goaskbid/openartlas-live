import fs from "node:fs/promises";

const configPath = "config/event-sources.json";
const dataPath = await exists("public/data/venues.generated.json") ? "public/data/venues.generated.json" : "public/data/venues.seed.json";
const config = JSON.parse(await fs.readFile(configPath, "utf8"));
const data = JSON.parse(await fs.readFile(dataPath, "utf8"));
const venues = Array.isArray(data.venues) ? data.venues : [];
const byId = new Map(venues.map(v => [v.id, v]));
let imported = 0;

for (const source of config.sources || []) {
  const venue = byId.get(source.venueId);
  if (!venue || !source.url) continue;
  try {
    const res = await fetch(source.url, { headers: { "user-agent": "openARTlasBot/1.0 (+https://openartlas.com/media-policy)" } });
    if (!res.ok) continue;
    const html = await res.text();
    const events = extractJsonLdEvents(html, source).concat(extractTextFallbackEvents(html, source));
    for (const event of events) {
      if (!isFreeEvent(event, source, html)) continue;
      if (!event.start || !event.title || !(event.source || event.url)) continue;
      venue.freeEvents ||= [];
      if (venue.freeEvents.some(e => e.id === event.id)) continue;
      venue.freeEvents.push(event);
      venue.categories = unique([...(venue.categories || []), ...(source.categories || ["free-event"])]);
      venue.sourceLinks = unique([...(venue.sourceLinks || []), source.url, event.source, event.url].filter(Boolean));
      imported += 1;
    }
  } catch (err) {
    console.warn(`event source skipped: ${source.name}: ${err.message}`);
  }
}

data.coverage ||= {};
data.coverage.freeEventVenues = venues.filter(v => (v.freeEvents || []).length).length;
data.coverage.eventImportPolicy = config.policy;
data.updatedAt = new Date().toISOString();
await fs.writeFile(dataPath, JSON.stringify(data, null, 2) + "\n", "utf8");
if (dataPath.endsWith("venues.generated.json") && await exists("public/data/venues.seed.json")) {
  await fs.writeFile("public/data/venues.seed.json", JSON.stringify(data, null, 2) + "\n", "utf8");
}
console.log(`imported ${imported} source-backed free events`);

function extractJsonLdEvents(html, source) {
  const out = [];
  const matches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of matches) {
    const raw = stripHtmlEntities(m[1].trim());
    try {
      const json = JSON.parse(raw);
      const rows = flatten(json).filter(x => String(x?.["@type"] || "").toLowerCase().includes("event"));
      for (const row of rows) {
        const offer = Array.isArray(row.offers) ? row.offers[0] : row.offers || {};
        const start = String(row.startDate || "").slice(0, 10);
        const end = String(row.endDate || row.startDate || "").slice(0, 10);
        out.push({
          id: slug(`${source.venueId}-${row.name || "event"}-${start}`),
          title: row.name || "Free event",
          type: row.eventAttendanceMode || "event",
          start, end,
          time: String(row.startDate || "").slice(11, 16),
          location: row.location?.name || source.name,
          priceText: priceText(offer),
          free: isZeroPrice(offer),
          performers: performers(row),
          source: row.url || source.url,
          url: row.url || source.url,
          note: "Imported from official event structured data. Verify current capacity, tickets, and changes on the official page.",
          categories: source.categories || ["free-event"]
        });
      }
    } catch (_) {}
  }
  return out;
}
function extractTextFallbackEvents(html, source) {
  const text = stripTags(html).replace(/\s+/g, " ");
  const out = [];
  const dateMatch = text.match(/(20\d{2})\D{0,20}(\d{1,2})\D{0,20}(\d{1,2})/);
  if (dateMatch && (source.freeSignals || []).some(s => text.toLowerCase().includes(String(s).toLowerCase()))) {
    const y = Number(dateMatch[1]);
    const m = String(Number(dateMatch[2])).padStart(2, "0");
    const d = String(Number(dateMatch[3])).padStart(2, "0");
    out.push({
      id: slug(`${source.venueId}-free-event-${y}-${m}-${d}`),
      title: source.eventTitle || source.name || "Source-backed free culture event",
      type: "free event",
      start: `${y}-${m}-${d}`,
      end: `${y}-${m}-${d}`,
      time: "See official page",
      location: source.name,
      priceText: "Free signal found on official source page",
      free: true,
      performers: [source.name],
      source: source.url,
      url: source.url,
      note: "Text importer found a free-event signal on the official page. Verify full details before travel.",
      categories: source.categories || ["free-event"]
    });
  }
  return out;
}
function flatten(x) { return Array.isArray(x) ? x.flatMap(flatten) : x?.["@graph"] ? flatten(x["@graph"]) : [x]; }
function performers(row) { return [row.performer, row.actor].flat().filter(Boolean).map(x => typeof x === "string" ? x : x.name).filter(Boolean); }
function priceText(offer) { return isZeroPrice(offer) ? "Free admission" : (offer?.price ? `${offer.price} ${offer.priceCurrency || ""}`.trim() : "Check official page"); }
function isZeroPrice(offer) { return String(offer?.price ?? "").trim() === "0" || /free/i.test(String(offer?.name || offer?.description || "")); }
function isFreeEvent(event, source, html) { const text = [event.title, event.priceText, event.note, html.slice(0, 40000)].join(" ").toLowerCase(); return event.free === true || (source.freeSignals || []).some(s => text.includes(String(s).toLowerCase())); }
function stripTags(v) { return String(v || "").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "); }
function stripHtmlEntities(v) { return String(v || "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#x2F;/g, "/"); }
function slug(v) { return String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100) || "event"; }
function unique(xs) { return [...new Set(xs.filter(Boolean))]; }
async function exists(path) { try { await fs.access(path); return true; } catch { return false; } }

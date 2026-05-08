import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = fs.readFileSync(path.join(root, "src/main.js"), "utf8");
const context = {
  console,
  window: { addEventListener() {}, isSecureContext: true },
  document: { getElementById() { return null; }, querySelector() { return null; }, createElement() { return {}; }, head: { appendChild() {} }, body: { appendChild() {} } },
  navigator: {},
  location: { hostname: "localhost" },
  Intl, Date, Math, Number, String, Set, Map, RegExp, URL, URLSearchParams, Promise, Error, Blob: class {}, encodeURIComponent, setTimeout, clearTimeout
};
vm.createContext(context);
vm.runInContext(source, context);
const api = context.window.openARTlasInternals;
if (!api) throw new Error("No internals exported");

const parsed = api.parseQuery("Zurich free Wednesday radius:10km near me");
if (!parsed.free && !parsed.wantsFree) throw new Error("free intent failed");
if (!parsed.near && !parsed.wantsNearby) throw new Error("nearby intent failed");
if (!parsed.weekdays.includes(3)) throw new Error("weekday intent failed");
if (!parsed.tokens.includes("zurich")) throw new Error("Zurich token missing");
if (parsed.tokens.includes("free") || parsed.tokens.includes("wednesday") || parsed.tokens.some(x => x.includes("radius"))) throw new Error("intent words leaked into text tokens");
if (Math.abs(parsed.radiusKm - 10) > 0.01) throw new Error("radius parse failed");

const data = JSON.parse(fs.readFileSync(path.join(root, "public/data/venues.seed.json"), "utf8"));
api.state.artistGuides = data.artistGuides.map(g => ({ ...g, aliases: [g.name, g.key, ...(g.aliases || [])].map(x => String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")) }));

const picasso = api.parseQuery("top 10 Picasso");
if (picasso.artistGuideKey !== "picasso") throw new Error("Picasso artist guide failed");
if (picasso.topN !== 10) throw new Error("top 10 parse failed");
const secondary = api.parseQuery("local gems near me radius:3km");
if (!secondary.secondary || !secondary.near || Math.abs(secondary.radiusKm - 3) > 0.01) throw new Error("secondary nearby parse failed");

const ids = new Set(data.venues.map(v => v.id));
for (const id of ["zentrum-paul-klee-bern", "kunstmuseum-bern", "kunstmuseum-basel", "fondation-beyeler-riehen", "sammlung-oskar-reinhart-am-roemerholz", "kunst-museum-winterthur-villa-flora", "museum-tinguely-basel", "fotomuseum-winterthur"]) {
  if (!ids.has(id)) throw new Error(`missing Swiss corridor venue: ${id}`);
}

const kunsthaus = api.normalizeVenue(data.venues.find(v => v.id === "kunsthaus-zurich"));
const wed = new Date(2026, 4, 6);
const free = api.getFree(kunsthaus, wed, wed, "all");
if (!free.hasFree) throw new Error("Kunsthaus Wednesday free rule failed");
const dist = api.km(47.37, 8.5481, 47.3769, 8.5417);
if (!(dist > 0.5 && dist < 1.5)) throw new Error("distance ranking failed");

const moma = api.normalizeVenue(data.venues.find(v => v.id === "moma-new-york"));
const momaNames = api.displayNames(moma);
if (!momaNames.includes("Pablo Picasso") || !momaNames.includes("Vincent van Gogh")) throw new Error("MoMA master index failed");
const louvre = api.normalizeVenue(data.venues.find(v => v.id === "louvre-paris"));
if (!api.displayNames(louvre).includes("Leonardo da Vinci")) throw new Error("Louvre master index failed");

const kleeCenter = api.normalizeVenue(data.venues.find(v => v.id === "zentrum-paul-klee-bern"));
if (!api.displayNames(kleeCenter).includes("Paul Klee")) throw new Error("Zentrum Paul Klee master index failed");
if (!/insula dulcamara|monument im fruchtland|tod und feuer/i.test(api.workBlob(kleeCenter))) throw new Error("Zentrum Paul Klee works missing");

const bern = api.normalizeVenue(data.venues.find(v => v.id === "kunstmuseum-bern"));
if (!/ad parnassum/i.test(api.workBlob(bern))) throw new Error("Kunstmuseum Bern Ad Parnassum missing");

const basel = api.normalizeVenue(data.venues.find(v => v.id === "kunstmuseum-basel"));
if (!/two brothers|les deux freres|man, woman and child/i.test(api.workBlob(basel))) throw new Error("Kunstmuseum Basel Picasso work missing");
if (!api.getFree(basel, wed, wed, "all").hasFree) throw new Error("Kunstmuseum Basel Wednesday free window missing");

const beyeler = api.normalizeVenue(data.venues.find(v => v.id === "fondation-beyeler-riehen"));
if (!/picasso|matisse|monet/i.test(api.workBlob(beyeler))) throw new Error("Fondation Beyeler works missing");

const winterthur = api.normalizeVenue(data.venues.find(v => v.id === "kunst-museum-winterthur-villa-flora"));
if (!/van gogh|bonnard|vallotton/i.test(api.workBlob(winterthur))) throw new Error("Villa Flora works missing");

for (const guide of data.artistGuides || []) {
  for (const row of guide.topVenues || []) {
    if (!ids.has(row.venueId)) throw new Error(`artist guide missing venue: ${guide.name} ${row.venueId}`);
  }
}

console.log("Search tests passed.");

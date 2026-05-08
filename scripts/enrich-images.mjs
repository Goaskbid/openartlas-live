import fs from "node:fs/promises";

const file = "public/data/venues.generated.json";
const limit = Number(process.env.OPENARTLAS_IMAGE_ENRICH_LIMIT || 450);
const concurrency = Number(process.env.OPENARTLAS_IMAGE_ENRICH_CONCURRENCY || 4);
const data = JSON.parse(await fs.readFile(file, "utf8"));
const venues = data.venues || [];
const candidates = venues
  .filter(v => v && v.title && !hasImage(v))
  .sort((a, b) => Number(b.prominence || 0) - Number(a.prominence || 0))
  .slice(0, limit);
let changed = 0;
let cursor = 0;
async function worker() {
  while (cursor < candidates.length) {
    const v = candidates[cursor++];
    try {
      const image = await searchCommons(v);
      if (image?.url) {
        v.image = image;
        v.sourceLinks = unique([...(v.sourceLinks || []), image.sourceUrl || image.url]);
        changed++;
      }
    } catch (err) {
      console.warn(`image skipped ${v.title}: ${err.message}`);
    }
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));
data.updatedAt = new Date().toISOString();
data.imageEnrichment = { updatedAt: data.updatedAt, checked: candidates.length, changed };
await fs.writeFile(file, JSON.stringify(data, null, 2), "utf8");
console.log(`image enrichment checked ${candidates.length}, added ${changed}`);

function hasImage(v) {
  if (typeof v.image === "string" && v.image) return true;
  if (v.image?.url) return true;
  for (const g of [...(v.masterWorks || []), ...(v.worksByMaster || [])]) {
    for (const w of g.works || []) if (w.imageUrl || w.thumbnail || w.image?.url) return true;
  }
  for (const w of v.spotlightWorks || []) if (w.imageUrl || w.thumbnail || w.image?.url) return true;
  return false;
}
async function searchCommons(v) {
  const query = [v.title, v.city, primaryLabel(v), "museum OR gallery OR exterior OR interior"]
    .filter(Boolean).join(" ").replace(/[\n\r|{}\[\]\^~*]/g, " ").slice(0, 180);
  const params = new URLSearchParams({
    action: "query", format: "json", origin: "*", generator: "search",
    gsrnamespace: "6", gsrlimit: "6", gsrsearch: query,
    prop: "imageinfo", iiprop: "url|extmetadata|mime", iiurlwidth: "960"
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`, {
    headers: { "User-Agent": "openARTlasAtlas/16.0 image-enrichment (GitHub Actions)" }
  });
  if (!res.ok) throw new Error(`Commons HTTP ${res.status}`);
  const json = await res.json();
  for (const page of Object.values(json.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    const url = info?.thumburl || info?.url;
    if (!url) continue;
    const bad = `${page.title || ""} ${url}`;
    if (/\.(svg|pdf|djvu)$/i.test(url) || /logo|map|floor|plan|icon|coat.of.arms|diagram|seal/i.test(bad)) continue;
    const credit = commonsCredit(info);
    return {
      url,
      credit,
      license: stripHtml(info.extmetadata?.LicenseShortName?.value || info.extmetadata?.UsageTerms?.value || "Open image candidate"),
      sourceUrl: info.descriptionurl || url,
      alt: page.title?.replace(/^File:/, "") || v.title,
      mode: "commons-search"
    };
  }
  return null;
}
function primaryLabel(v) {
  const c = v.categories || [];
  if (c.includes("art") || c.includes("gallery")) return "art museum";
  if (c.includes("history") || c.includes("archaeology")) return "historic site";
  if (c.includes("park") || c.includes("garden")) return "garden park";
  if (c.includes("stadium")) return "stadium";
  return c[0] || "museum";
}
function commonsCredit(info) {
  const meta = info?.extmetadata || {};
  const artist = stripHtml(meta.Artist?.value || meta.Credit?.value || "Wikimedia Commons");
  const license = stripHtml(meta.LicenseShortName?.value || meta.UsageTerms?.value || "open image candidate");
  return `${artist}${license ? " | " + license : ""}`.slice(0, 200);
}
function stripHtml(value) { return String(value || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); }
function unique(arr) { return [...new Set(arr.filter(Boolean))]; }

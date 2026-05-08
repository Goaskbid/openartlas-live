export function slug(value) {
  return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90) || "openartlas";
}
export function uniqueBy(items, keyFn) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const key = keyFn(item);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}
export function sourceSearchLinks(title, city, country) {
  const q = encodeURIComponent(`${title} ${city} ${country}`);
  return [`https://www.openstreetmap.org/search?query=${q}`, `https://www.wikidata.org/w/index.php?search=${encodeURIComponent(title)}`];
}

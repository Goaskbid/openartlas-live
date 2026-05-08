export async function fetchOfficialExhibitions(venues) {
  const out = [];
  for (const venue of venues) {
    if (!venue.officialSite) {
      out.push(venue);
      continue;
    }
    try {
      const found = await scrapeJsonLdEvents(venue.officialSite);
      const exhibitions = mergeExhibitions(venue.exhibitions || [], found);
      out.push({ ...venue, exhibitions });
      await sleep(800);
    } catch {
      out.push(venue);
    }
  }
  return out;
}

async function scrapeJsonLdEvents(url) {
  const res = await fetch(url, { headers: { "User-Agent": process.env.USER_AGENT || "openARTlasAtlas/3.0 contact@example.com" } });
  if (!res.ok) return [];
  const html = await res.text();
  const scripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const events = [];
  for (const script of scripts) {
    try {
      const data = JSON.parse(script[1].trim());
      const nodes = Array.isArray(data) ? data : [data, ...(data["@graph"] || [])];
      for (const node of nodes) {
        const type = Array.isArray(node["@type"]) ? node["@type"].join(" ") : node["@type"];
        if (!/Event|Exhibition/i.test(type || "")) continue;
        events.push({
          title: node.name,
          start: cleanDate(node.startDate),
          end: cleanDate(node.endDate || node.startDate),
          artists: [],
          priceNote: node.offers?.price ? `Price ${node.offers.price}` : "Check official ticket rules",
          source: url
        });
      }
    } catch { continue; }
  }
  return events.filter(e => e.title && e.start && e.end);
}
function mergeExhibitions(existing, found) {
  const keys = new Set(existing.map(e => `${e.title}-${e.start}-${e.end}`.toLowerCase()));
  const merged = [...existing];
  for (const e of found) {
    const key = `${e.title}-${e.start}-${e.end}`.toLowerCase();
    if (!keys.has(key)) merged.push(e);
  }
  return merged;
}
function cleanDate(value) { return value ? String(value).slice(0, 10) : null; }
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

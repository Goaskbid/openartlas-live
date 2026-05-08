import fs from "node:fs/promises";

const dataPath = "public/data/venues.generated.json";
const outPath = "public/data/ai-curation.generated.json";
const raw = await fs.readFile(dataPath, "utf8").catch(() => fs.readFile("public/data/venues.seed.json", "utf8"));
const data = JSON.parse(raw);
const venues = Array.isArray(data.venues) ? data.venues : [];

function hasFree(v) {
  return (v.priceRules || []).some(r => ["always", "daily", "weekly", "monthly", "date", "dateList", "range"].includes(r.type));
}
function names(v) {
  return [...new Set([...(v.artists || []), ...(v.masterIndex || []).map(x => typeof x === "string" ? x : x.name)].filter(Boolean))].slice(0, 8);
}
function feature(v) {
  const ex = (v.exhibitions || [])[0];
  if (ex) return { label: "Hero exhibition", title: ex.title, detail: [ex.start, ex.end].filter(Boolean).join(" to ") };
  const work = (v.spotlightWorks || [])[0] || Object.values(v.artworksByMaster || {}).flat()[0];
  if (work) return { label: "Work to see", title: work.title, detail: [work.artist, work.date].filter(Boolean).join(", ") };
  return { label: "Why go", title: (v.categories || ["Culture"])[0], detail: v.summary || "Culture venue." };
}

const shortlist = venues
  .filter(v => v.title && v.city && v.country)
  .map(v => ({
    id: v.id,
    title: v.title,
    city: v.city,
    country: v.country,
    categories: (v.categories || []).slice(0, 5),
    free: hasFree(v),
    prominence: Number(v.prominence || 0),
    masters: names(v),
    feature: feature(v),
    sourceLinks: (v.sourceLinks || []).slice(0, 3)
  }))
  .sort((a, b) => Number(b.free) - Number(a.free) || b.prominence - a.prominence)
  .slice(0, 80);

async function writeFallback(reason = "local heuristic") {
  const routes = shortlist.slice(0, 24).map((v, i) => ({
    id: v.id,
    rank: i + 1,
    title: v.title,
    summary: `${v.title} is promoted for ${v.free ? "free access signal" : "collection strength"}, ${v.feature.label.toLowerCase()}, and city relevance.`,
    reasons: [v.free ? "Free access signal" : "Paid or unverified free window", v.feature.label, v.masters.length ? `Masters: ${v.masters.slice(0, 3).join(", ")}` : "Master index pending"]
  }));
  await fs.writeFile(outPath, JSON.stringify({ updatedAt: new Date().toISOString(), mode: reason, routes }, null, 2));
  console.log(`wrote ${outPath} with ${routes.length} routes`);
}

const key = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL;
if (!key || !model) {
  await writeFallback("local heuristic, set OPENAI_API_KEY and OPENAI_MODEL for generated narratives");
  process.exit(0);
}

const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    routes: {
      type: "array",
      maxItems: 24,
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          id: { type: "string" },
          rank: { type: "number" },
          title: { type: "string" },
          summary: { type: "string" },
          reasons: { type: "array", items: { type: "string" }, maxItems: 4 }
        },
        required: ["id", "rank", "title", "summary", "reasons"]
      }
    }
  },
  required: ["routes"]
};

try {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      input: [
        { role: "developer", content: [{ type: "input_text", text: "You write concise travel-curator reasons for a culture finder. Use only supplied venue data. Return valid JSON only." }] },
        { role: "user", content: [{ type: "input_text", text: JSON.stringify({ venues: shortlist }) }] }
      ],
      text: { format: { type: "json_schema", name: "openartlas_ai_curations", schema, strict: true } }
    })
  });
  if (!response.ok) throw new Error(`Responses API ${response.status}`);
  const json = await response.json();
  const text = json.output_text || json.output?.flatMap(o => o.content || []).find(c => c.type === "output_text")?.text || "";
  const parsed = JSON.parse(text);
  await fs.writeFile(outPath, JSON.stringify({ updatedAt: new Date().toISOString(), mode: "responses-api", ...parsed }, null, 2));
  console.log(`wrote ${outPath} with ${parsed.routes?.length || 0} routes`);
} catch (err) {
  console.warn(`AI curation failed: ${err.message}`);
  await writeFallback("local heuristic after AI curation failure");
}

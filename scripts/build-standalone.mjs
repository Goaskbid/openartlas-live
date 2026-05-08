import fs from "node:fs/promises";
import path from "node:path";

let html = await fs.readFile("index.html", "utf8");
let css = await fs.readFile("src/styles.css", "utf8");
let js = await fs.readFile("src/main.js", "utf8");
let data;
try {
  data = await fs.readFile("public/data/venues.generated.json", "utf8");
} catch (_) {
  data = await fs.readFile("public/data/venues.seed.json", "utf8");
}
let globalData = "";
// V22 standalone embeds the launch dataset only. The deployable ZIP still ships global-index.json for fetch-based atlas loading.
try {
  const maybeGlobal = await fs.readFile("public/data/global-index.json", "utf8");
  const launch = JSON.parse(data);
  const full = JSON.parse(maybeGlobal);
  const launchCount = (launch.venues || []).length;
  const fullCount = (full.venues || []).length;
  if (fullCount > launchCount + 5000) globalData = maybeGlobal;
} catch (_) {}
let aiData = "";
try {
  aiData = await fs.readFile("public/data/ai-curation.generated.json", "utf8");
} catch (_) {}
let refreshMeta = "";
try {
  refreshMeta = await fs.readFile("public/data/refresh-meta.json", "utf8");
} catch (_) {}
let externalRatings = "";
for (const ratingsPath of ["public/data/ratings.imported.json", "public/data/ratings.external.json"]) {
  try { externalRatings = await fs.readFile(ratingsPath, "utf8"); break; } catch (_) {}
}
if (refreshMeta || externalRatings) {
  try {
    const dataObj = JSON.parse(data);
    if (refreshMeta) dataObj.refreshMeta = JSON.parse(refreshMeta);
    if (externalRatings) dataObj.externalRatings = JSON.parse(externalRatings);
    data = JSON.stringify(dataObj);
  } catch (_) {}
}
let runtimeJs = "";
try {
  runtimeJs = await fs.readFile("public/data/runtime.generated.js", "utf8");
} catch (_) {}
let ratingsData = "";
try {
  ratingsData = await fs.readFile("public/data/ratings.external.json", "utf8");
} catch (_) {}

const cssSlot = "<!-- OPENARTLAS_STANDALONE_CSS -->";
const jsSlot = "<!-- OPENARTLAS_STANDALONE_JS -->";
const runtimeSlot = "<!-- OPENARTLAS_RUNTIME_JS -->";
html = html
  .replace('<link rel="stylesheet" href="./src/styles.css">', cssSlot)
  .replace('<script src="./public/data/runtime.generated.js"></script>', runtimeSlot)
  .replace('<script type="module" src="./src/main.js"></script>', jsSlot)
  .replace(/href="\.\//g, 'href="')
  .replace(/src="\.\//g, 'src="');
html = await inlineImageAssets(html, [
  "public/assets/favicon.png",
  "public/assets/openartlas-logo-header.png",
  "public/assets/openartlas-logo-watermark.png"
]);
css = await inlineImageAssets(css, [
  "public/assets/openartlas-logo-header.png",
  "public/assets/openartlas-logo-watermark.png",
  "public/assets/favicon.png"
]);
js = await inlineImageAssets(js, [
  "public/assets/openartlas-logo-header.png",
  "public/assets/openartlas-logo-watermark.png",
  "public/assets/favicon.png"
]);

const safeData = jsonSafe(data);
const safeGlobal = globalData ? jsonSafe(globalData) : "";
const safeAi = aiData ? jsonSafe(aiData) : "";
const safeJs = scriptSafe(js);
const globalTag = safeGlobal ? `<script type="application/json" id="openartlas-global-data">${safeGlobal}</script>\n` : "";
const aiTag = safeAi ? `<script>window.OPENARTLAS_AI_CURATION=${safeAi};</script>\n` : "";
const ratingsTag = ratingsData ? `<script>window.OPENARTLAS_EXTERNAL_RATINGS=${jsonSafe(ratingsData)};</script>\n` : "";
const dataTag = `<script>window.OPENARTLAS_DATA=${safeData};</script>\n`;

let out = html
  .replace(cssSlot, () => `<style>\n${css}\n</style>`)
  .replace(runtimeSlot, () => runtimeJs ? `<script>\n${scriptSafe(runtimeJs)}\n</script>` : "")
  .replace(jsSlot, () => `${globalTag}${dataTag}${aiTag}${ratingsTag}<script type="module">\n${safeJs}\n</script>`);

await fs.writeFile("openartlas-standalone.html", out, "utf8");
console.log("built openartlas-standalone.html");

function jsonSafe(value) {
  return String(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

function scriptSafe(value) {
  return String(value).replace(/<\/script/gi, "<\\/script");
}


async function inlineImageAssets(input, assets) {
  let out = input;
  for (const asset of assets) {
    try {
      const bytes = await fs.readFile(asset);
      const ext = path.extname(asset).toLowerCase();
      const mime = ext === ".webp" ? "image/webp" : ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : ext === ".svg" ? "image/svg+xml" : "image/png";
      const uri = `data:${mime};base64,${bytes.toString("base64")}`;
      out = out.replaceAll(`./${asset}`, uri);
      out = out.replaceAll(asset, uri);
      out = out.replaceAll("./data:image", "data:image");
    } catch (_) {}
  }
  return out;
}

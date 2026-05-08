import fs from "node:fs/promises";

const config = {
  version: "30.0.0",
  googleCmpReady: envBool("OPENARTLAS_GOOGLE_CMP_READY"),
  adsenseClient: process.env.OPENARTLAS_ADSENSE_CLIENT || "",
  adsenseHeroSlot: process.env.OPENARTLAS_ADSENSE_HERO_SLOT || "",
  aiEndpoint: process.env.OPENARTLAS_AI_ENDPOINT || "",
  ratingEndpoint: process.env.OPENARTLAS_RATING_ENDPOINT || "/api/ratings"
};

const js = `window.OPENARTLAS_RUNTIME=${JSON.stringify(config)};\n` +
  `window.OPENARTLAS_GOOGLE_CMP_READY=Boolean(window.OPENARTLAS_RUNTIME.googleCmpReady);\n` +
  `window.OPENARTLAS_ADSENSE_CLIENT=window.OPENARTLAS_RUNTIME.adsenseClient||"";\n` +
  `window.OPENARTLAS_ADSENSE_HERO_SLOT=window.OPENARTLAS_RUNTIME.adsenseHeroSlot||"";\n` +
  `window.OPENARTLAS_AI_ENDPOINT=window.OPENARTLAS_RUNTIME.aiEndpoint||"";\n` +
  `window.OPENARTLAS_RATING_ENDPOINT=window.OPENARTLAS_RUNTIME.ratingEndpoint||"/api/ratings";\n`;

await fs.mkdir("public/data", { recursive: true });
await fs.writeFile("public/data/runtime.generated.js", js, "utf8");
console.log("wrote public/data/runtime.generated.js");

function envBool(name) {
  const v = String(process.env[name] || "").trim().toLowerCase();
  return ["1", "true", "yes", "on"].includes(v);
}

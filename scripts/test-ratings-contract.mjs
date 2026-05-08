import fs from "node:fs";
const src = fs.readFileSync("src/main.js", "utf8");
const fn = fs.readFileSync("functions/api/ratings.js", "utf8");
if (new RegExp("localStorage\\.setItem\\(RATING" + "_PREFIX|oal" + "_rating_").test(src)) throw new Error("Local-only rating storage found");
if (!/fetch\(ratingEndpoint\(\)/.test(src)) throw new Error("Rating endpoint POST not wired");
if (!/OPENARTLAS_DB/.test(fn) || !/venue_ratings/.test(fn)) throw new Error("Server rating store missing");
if (src.includes(["Soft launch", "model:", "your", "5 star", "rating", "is", "first", "party"].join(" "))) throw new Error("Old rating copy still present");
console.log("ratings contract passed");

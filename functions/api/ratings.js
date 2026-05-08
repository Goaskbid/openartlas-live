const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "content-type,accept"
};

export async function onRequestOptions() {
  return json({ ok: true });
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const venueId = cleanVenueId(url.searchParams.get("venueId"));
  if (!venueId) return json({ ok: false, error: "missing_venue_id" }, 400);
  const db = context.env.OPENARTLAS_DB;
  if (!db) return json({ ok: false, error: "ratings_store_not_configured" }, 503);
  await ensureSchema(db);
  return json(await aggregateFor(db, venueId));
}

export async function onRequestPost(context) {
  const db = context.env.OPENARTLAS_DB;
  if (!db) return json({ ok: false, error: "ratings_store_not_configured" }, 503);
  let body = {};
  try { body = await context.request.json(); } catch (_) {}
  const venueId = cleanVenueId(body.venueId);
  const rating = Math.round(Number(body.rating || body.value || 0));
  if (!venueId) return json({ ok: false, error: "missing_venue_id" }, 400);
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) return json({ ok: false, error: "invalid_rating" }, 400);
  await ensureSchema(db);
  const fingerprint = await requestFingerprint(context.request, context.env.OPENARTLAS_RATING_SALT || "replace-this-rating-salt");
  const now = new Date().toISOString();
  await db.prepare(`INSERT INTO venue_ratings (venue_id, fingerprint, rating, created_at, updated_at)
    VALUES (?1, ?2, ?3, ?4, ?4)
    ON CONFLICT(venue_id, fingerprint) DO UPDATE SET rating = excluded.rating, updated_at = excluded.updated_at`)
    .bind(venueId, fingerprint, rating, now).run();
  const result = await aggregateFor(db, venueId);
  result.userRating = rating;
  result.saved = true;
  return json(result);
}

async function ensureSchema(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS venue_ratings (
    venue_id TEXT NOT NULL,
    fingerprint TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (venue_id, fingerprint)
  )`).run();
  await db.prepare(`CREATE INDEX IF NOT EXISTS idx_venue_ratings_venue ON venue_ratings (venue_id)`).run();
}

async function aggregateFor(db, venueId) {
  const row = await db.prepare("SELECT AVG(rating) AS rating, COUNT(*) AS count, MAX(updated_at) AS updatedAt FROM venue_ratings WHERE venue_id = ?1")
    .bind(venueId).first();
  const rating = Number(row?.rating || 0);
  const count = Number(row?.count || 0);
  return { ok: true, venueId, aggregate: { rating: count ? Math.round(rating * 100) / 100 : 0, count, updatedAt: row?.updatedAt || "" } };
}

function cleanVenueId(value) {
  const id = String(value || "").trim();
  if (!/^[a-zA-Z0-9_.:-]{2,180}$/.test(id)) return "";
  return id;
}

async function requestFingerprint(request, salt) {
  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";
  const ua = request.headers.get("user-agent") || "";
  const raw = `${salt}|${ip}|${ua}`;
  const data = new TextEncoder().encode(raw);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

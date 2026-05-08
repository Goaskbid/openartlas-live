import fs from 'node:fs/promises';

const DATA_PATH = 'public/data/venues.generated.json';
const DATASET_URL = 'https://data.unesco.org/explore/dataset/whc001/';
const EXPORT_URL = 'https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/exports/json?lang=en&timezone=UTC';
const RECORDS_URL = 'https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records';
const LOCAL_CSV_PATHS = [process.env.OPENARTLAS_UNESCO_CSV, 'data/whc-sites-2025.csv', 'public/data/whc-sites-2025.csv'].filter(Boolean);

const data = JSON.parse(await fs.readFile(DATA_PATH, 'utf8'));
const records = await loadUnescoRecords();
if (!records.length) {
  console.log('UNESCO World Heritage layer not changed: source unavailable or returned zero records.');
  process.exit(0);
}
const venues = records.map(recordToVenue).filter(Boolean);

const byId = new Map((data.venues || []).map(v => [v.id, v]));
let added = 0;
let updated = 0;
for (const v of venues) {
  const existing = byId.get(v.id);
  if (!existing) {
    byId.set(v.id, v);
    added++;
  } else {
    byId.set(v.id, merge(existing, v));
    updated++;
  }
}

data.venues = [...byId.values()];
data.updatedAt = new Date().toISOString();
data.version = '33.0.0';
data.coverage = {
  ...(data.coverage || {}),
  unescoSites: venues.length,
  unescoSource: DATASET_URL,
  unescoUpdatedAt: new Date().toISOString()
};
await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), 'utf8');
console.log(`imported UNESCO World Heritage layer: ${venues.length} sites, ${added} added, ${updated} updated`);

async function loadUnescoRecords() {
  try {
    const res = await fetch(EXPORT_URL, { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const json = await res.json();
      const rows = Array.isArray(json) ? json : (json.results || json.records || json.data || []);
      if (rows.length) return rows;
    }
  } catch (err) {
    console.warn(`UNESCO export failed: ${err.message}`);
  }
  const out = [];
  try {
    for (let offset = 0; offset < 5000; offset += 100) {
      const url = `${RECORDS_URL}?limit=100&offset=${offset}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) break;
      const json = await res.json();
      const rows = json.results || json.records || [];
      if (!rows.length) break;
      out.push(...rows);
      if (rows.length < 100) break;
    }
  } catch (err) {
    console.warn(`UNESCO records failed: ${err.message}`);
  }
  if (out.length) return out;
  for (const path of LOCAL_CSV_PATHS) {
    try {
      const text = await fs.readFile(path, 'utf8');
      const rows = parseCsv(text);
      if (rows.length) {
        console.log(`loaded UNESCO fallback CSV: ${path} (${rows.length} rows)`);
        return rows;
      }
    } catch (_) {}
  }
  return out;
}

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  const pushCell = () => { row.push(cell); cell = ''; };
  const pushRow = () => { if (row.length && row.some(x => String(x).trim())) rows.push(row); row = []; };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') q = false;
      else cell += ch;
    } else {
      if (ch === '"') q = true;
      else if (ch === ',') pushCell();
      else if (ch === '\n') { pushCell(); pushRow(); }
      else if (ch !== '\r') cell += ch;
    }
  }
  pushCell(); pushRow();
  if (rows.length < 2) return [];
  const headers = rows.shift().map(h => String(h || '').trim());
  return rows.map(values => Object.fromEntries(headers.map((h, i) => [h, values[i] || ''])));
}

function recordToVenue(input) {
  const f = input?.record?.fields || input?.fields || input;
  if (!f || typeof f !== 'object') return null;
  const title = val(f, ['en_name','name_en','property_name','site','name','title','name_en_txt']);
  if (!title) return null;
  const coords = getCoords(f);
  if (!coords) return null;
  const idNum = val(f, ['id_number','unique_number','id_no','whc_id','id','site_id','property_id']);
  const country = cleanCountry(val(f, ['states_name_en','state_name_en','country_en','country','states','state','countries']));
  const category = val(f, ['category','category_short','type','site_type']) || 'Cultural';
  const region = val(f, ['region_en','region','unesco_region']);
  const year = val(f, ['date_inscribed','inscribed','year','inscription_year']);
  const description = val(f, ['short_description_en','description_en','justification_en','brief_description_en','short_description','description']);
  const criteria = val(f, ['criteria_txt','criteria','criteria_en']);
  const official = idNum ? `https://whc.unesco.org/en/list/${String(idNum).replace(/[^0-9]/g, '')}` : DATASET_URL;
  const cats = categoryCats(category);
  const city = val(f, ['location','location_en','municipality','city','area']) || nearestLabel(title, country);
  const summary = description ? stripHtml(description).slice(0, 620) : `${title} is listed by UNESCO as a World Heritage ${String(category).toLowerCase()} site. It is included for outstanding universal value; verify access points, protected zones, hours, and visitor rules before travel.`;
  const people = ['UNESCO World Heritage'];
  const natural = /natural/i.test(category);
  return {
    id: `unesco-${idNum ? String(idNum).replace(/[^0-9a-z]/gi, '-') : slug(`${title}-${country}`)}`,
    title,
    city,
    country: country || 'International',
    region: regionForCountry(country) || regionFromUnesco(region),
    address: `${title}, ${country || ''}`.replace(/, $/, ''),
    lat: coords.lat,
    lon: coords.lon,
    categories: cats,
    eras: ['UNESCO World Heritage', year ? `Inscribed ${year}` : '', natural ? 'Natural heritage' : 'Cultural heritage'].filter(Boolean),
    artists: [],
    keyNames: people.map(name => ({ name, note: 'Institutional heritage designation.' })),
    masterIndex: [],
    spotlightWorks: [],
    masterWorks: [],
    summary,
    teaser: `${title} is a UNESCO World Heritage ${String(category).toLowerCase()} site in ${country || 'the global heritage list'}. It is promoted as world-class cultural or natural heritage. ${criteria ? `UNESCO criteria: ${String(criteria).replace(/\s+/g, ' ').slice(0, 160)}.` : 'Open the detail card for access, route, source, and review links.'}`,
    officialSite: official,
    bookingUrl: official,
    sourceLinks: [official, DATASET_URL],
    weeklyHours: {},
    hoursUnknown: true,
    priceRules: [],
    priceUnknown: true,
    exhibitions: [],
    freeEvents: [],
    prominence: natural ? 88 : 91,
    confidence: 0.92,
    dataTier: 'unesco-official',
    tags: ['unesco', 'world heritage', 'world-class', 'popular', natural ? 'natural heritage' : 'cultural heritage'],
    contact: { contactUrl: official },
    social: {},
    aliases: [title, `${title} UNESCO`, `${title} World Heritage`, country].filter(Boolean)
  };
}

function categoryCats(category) {
  const c = norm(category);
  if (c.includes('mixed')) return ['unesco','history','park','viewpoint'];
  if (c.includes('natural')) return ['unesco','park','natural-history','viewpoint'];
  return ['unesco','history','architecture'];
}

function getCoords(f) {
  const directLat = num(val(f, ['latitude','lat','y','geo_lat']));
  const directLon = num(val(f, ['longitude','lon','lng','x','geo_lon','geo_lng']));
  if (Number.isFinite(directLat) && Number.isFinite(directLon)) return { lat: directLat, lon: directLon };
  for (const key of Object.keys(f)) {
    const v = f[key];
    if (/geo|coord|point|location/i.test(key)) {
      const parsed = parseCoord(v);
      if (parsed) return parsed;
    }
  }
  return null;
}
function parseCoord(v) {
  if (!v) return null;
  if (Array.isArray(v) && v.length >= 2) {
    const a = num(v[0]), b = num(v[1]);
    if (Number.isFinite(a) && Number.isFinite(b)) return Math.abs(a) <= 90 ? { lat: a, lon: b } : { lat: b, lon: a };
  }
  if (typeof v === 'object') {
    const lat = num(v.lat ?? v.latitude ?? v.y);
    const lon = num(v.lon ?? v.lng ?? v.longitude ?? v.x);
    if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
    if (Array.isArray(v.coordinates)) return parseCoord(v.coordinates);
  }
  const s = String(v);
  let m = s.match(/Point\(([-0-9.]+)\s+([-0-9.]+)\)/i);
  if (m) return { lon: num(m[1]), lat: num(m[2]) };
  m = s.match(/([-0-9.]+)\s*,\s*([-0-9.]+)/);
  if (m) {
    const a = num(m[1]), b = num(m[2]);
    if (Number.isFinite(a) && Number.isFinite(b)) return Math.abs(a) <= 90 ? { lat: a, lon: b } : { lat: b, lon: a };
  }
  return null;
}
function val(obj, names) {
  const lookup = new Map(Object.keys(obj || {}).map(k => [norm(k), k]));
  for (const name of names) {
    const key = lookup.get(norm(name));
    const raw = key ? obj[key] : undefined;
    if (raw === undefined || raw === null || raw === '') continue;
    if (Array.isArray(raw)) return raw.map(x => typeof x === 'object' ? (x.name || x.label || x.value || '') : x).filter(Boolean).join(', ');
    if (typeof raw === 'object') return raw.name || raw.label || raw.value || JSON.stringify(raw);
    return String(raw).trim();
  }
  return '';
}
function merge(existing, incoming) {
  const out = { ...existing };
  for (const key of ['categories','eras','tags','aliases','sourceLinks']) out[key] = uniq([...(existing[key] || []), ...(incoming[key] || [])]);
  out.summary = longer(existing.summary, incoming.summary);
  out.teaser = longer(existing.teaser, incoming.teaser);
  out.prominence = Math.max(Number(existing.prominence || 0), Number(incoming.prominence || 0));
  out.confidence = Math.max(Number(existing.confidence || 0), Number(incoming.confidence || 0));
  if (!out.officialSite) out.officialSite = incoming.officialSite;
  if (!out.bookingUrl) out.bookingUrl = incoming.bookingUrl;
  out.keyNames = [...(existing.keyNames || []), ...(incoming.keyNames || [])];
  return out;
}
function cleanCountry(x) { return String(x || '').replace(/<[^>]+>/g, '').replace(/\s*;\s*/g, ', ').replace(/\s+/g, ' ').trim(); }
function nearestLabel(title, country) { return String(title || '').split(/[,:-]/)[0].slice(0, 60) || country || 'UNESCO site'; }
function stripHtml(x) { return String(x || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function longer(a,b) { return String(b || '').length > String(a || '').length ? b : a; }
function num(x) { const n = Number(x); return Number.isFinite(n) ? n : NaN; }
function slug(x) { return norm(x).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 120); }
function norm(x) { return String(x || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); }
function uniq(x) { return [...new Set((x || []).filter(Boolean))]; }
function regionFromUnesco(r) {
  const n = norm(r);
  if (/asia|pacific/.test(n)) return 'apac';
  if (/europe|north america/.test(n)) return 'europe';
  if (/latin|caribbean/.test(n)) return 'latin-america';
  return 'world';
}
function regionForCountry(country) {
  const c = norm(country).split(',')[0].trim();
  const europe = ['switzerland','france','germany','italy','spain','austria','netherlands','belgium','united kingdom','ireland','denmark','sweden','norway','finland','poland','czechia','greece','portugal'];
  const na = ['united states','canada','mexico'];
  const apac = ['japan','china','india','singapore','australia','new zealand','thailand','vietnam','malaysia','indonesia','cambodia','south korea','korea','taiwan'];
  if (europe.includes(c)) return 'europe';
  if (na.includes(c)) return 'north-america';
  if (apac.includes(c)) return c === 'australia' || c === 'new zealand' ? 'anz' : 'apac';
  return 'world';
}

const CAT = {
  art: ["Art", "#2454ff"], literature: ["Literature", "#7b3ff2"], music: ["Music", "#008c7a"], theatre: ["Stage", "#b8512a"], opera: ["Opera", "#c71f7e"], "concert-hall": ["Concert hall", "#008c7a"], church: ["Church", "#7b3ff2"], "free-event": ["Free event", "#5f9412"], philosophy: ["Ideas", "#a87123"], museum: ["Museum", "#1f1a17"], gallery: ["Gallery", "#2454ff"], history: ["History", "#b8512a"], archaeology: ["Archaeology", "#9a4b22"], architecture: ["Architecture", "#7b3ff2"], design: ["Design", "#d3a10b"], photography: ["Photography", "#c71f7e"], science: ["Science", "#008c7a"], "natural-history": ["Natural history", "#008c7a"], unesco: ["UNESCO", "#0e6a52"], nature: ["Nature", "#3d8c40"], "world-cultures": ["World cultures", "#8c4bff"], park: ["Park", "#3d8c40"], garden: ["Garden", "#3d8c40"], "public-space": ["Public space", "#3d8c40"], "public-art": ["Public art", "#2454ff"], viewpoint: ["Viewpoint", "#3d8c40"], religious: ["Religious", "#7b3ff2"], temple: ["Temple", "#7b3ff2"], stadium: ["Stadium", "#0f6cbd"], memorial: ["Memorial", "#6e6259"], library: ["Library", "#7b3ff2"], market: ["Market", "#d3a10b"], family: ["Family", "#e56a00"], "theme-park": ["Theme park", "#e56a00"], government: ["Government", "#6e6259"], zoo: ["Zoo", "#008c7a"]
};

const CAT_FACETS = {
  art: { label: "Art", color: "#2454ff", cats: ["art", "museum", "public-art", "photography", "design"] },
  gallery: { label: "Galleries", color: "#6f8f00", cats: ["gallery", "art", "public-art"] },
  heritage: { label: "World heritage", color: "#0e6a52", cats: ["unesco", "history", "architecture", "park", "natural-history", "viewpoint"] },
  history: { label: "History", color: "#b8512a", cats: ["history", "archaeology", "architecture", "memorial", "literature", "theatre", "music", "philosophy"] },
  green: { label: "Open air", color: "#008c7a", cats: ["park", "garden", "viewpoint", "public-space"] },
  sacred: { label: "Sacred", color: "#7b3ff2", cats: ["religious", "temple"] },
  family: { label: "Family", color: "#e56a00", cats: ["family", "theme-park", "zoo", "science", "natural-history", "world-cultures"] },
  stadium: { label: "Stadium", color: "#0f6cbd", cats: ["stadium"] },
  library: { label: "Library", color: "#7b3ff2", cats: ["library"] },
  market: { label: "Markets", color: "#d3a10b", cats: ["market", "government"] },
  events: { label: "Free events", color: "#5f9412", cats: ["free-event", "opera", "concert-hall", "theatre", "music", "church", "religious"] }
};
const CAT_FACET_ORDER = ["art", "gallery", "heritage", "events", "history", "green", "sacred", "family", "stadium", "library", "market"];

const AUD = {
  all: "Adult visitor", children: "Child or teen", students: "Student", disabled: "Visitor with disability", "care-partner": "Care partner", members: "Member", "local-resident": "Local resident", "ny-resident": "NY resident", "ny-nj-ct-student": "NY, NJ, CT student", "eea-under-26": "EEA under 26", "nz-resident": "New Zealand resident", "zurich-card": "Zurich Card", "city-card": "City card", unemployed: "Unemployed", affiliate: "Affiliate"
};

const REG = { west: "West", europe: "Europe", "north-america": "North America", apac: "APAC", anz: "Australia and New Zealand", "latin-america": "Latin America" };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAY = new Map([["sun", 0], ["sunday", 0], ["mon", 1], ["monday", 1], ["tue", 2], ["tues", 2], ["tuesday", 2], ["wed", 3], ["weds", 3], ["wednesday", 3], ["thu", 4], ["thur", 4], ["thurs", 4], ["thursday", 4], ["fri", 5], ["friday", 5], ["sat", 6], ["saturday", 6]]);
const STOP = new Set("a an and are at by for from i in is it me my near nearby here culture cultural layer of on or the to we with you your today tomorrow tonight during stay trip visit visiting show find place things thing do can could should free gratis no cost open closed closure renovation cheap budget around closest good best top every all any what which who where when see seeing viewed viewing spot spots museum museums gallery galleries artwork artworks collection collections work works route trail trails for similar adjacent secondary local locals hidden underrated offbeat famous lesser known lesser-known neighborhood neighbourhood gem gems".split(" "));
const CAT_ALIAS = { arts: "art", artist: "art", artists: "art", museums: "museum", galerie: "gallery", galleries: "gallery", historic: "history", historical: "history", archeology: "archaeology", buildings: "architecture", building: "architecture", photo: "photography", photos: "photography", natural: "natural-history", parks: "park", gardens: "garden", stadiums: "stadium", arena: "stadium", arenas: "stadium", memorials: "memorial", temples: "temple", literature: "literature", literary: "literature", writer: "literature", writers: "literature", poet: "literature", poets: "literature", book: "literature", books: "literature", music: "music", composer: "music", composers: "music", theatre: "theatre", theater: "theatre", philosophy: "philosophy", ideas: "philosophy", shrine: "religious", shrines: "religious", church: "religious", cathedral: "religious", markets: "market", libraries: "library", view: "viewpoint", views: "viewpoint", viewpoint: "viewpoint", themepark: "theme-park", amusement: "theme-park", zoo: "zoo", heritage: "unesco", unesco: "unesco", worldheritage: "unesco", "world-heritage": "unesco", nature: "nature", naturalheritage: "unesco", "natural-heritage": "unesco", opera: "opera", operas: "opera", opernhaus: "opera", concert: "concert-hall", concerts: "concert-hall", "concert-hall": "concert-hall", hall: "concert-hall", halls: "concert-hall", church: "church", churches: "church", cathedral: "church", cathedrals: "church", freeevent: "free-event", event: "free-event", events: "free-event" };
const CITY_ALIAS = { nyc: "new york", manhattan: "new york", dc: "washington dc", washington: "washington dc", la: "los angeles", sf: "san francisco", bay: "san francisco", hk: "hong kong", sg: "singapore", tyo: "tokyo", syd: "sydney", melb: "melbourne", kl: "kuala lumpur", seoul: "seoul", zurich: "zurich" };

const IMAGE_LOOKUP_LIMIT = 48;
const IMAGE_COOKIE = "oal_location_choice_v33";
const CONSENT_COOKIE = "oal_privacy_consent";
const RATING_ENDPOINT_PATH = "/api/ratings";
const RATING_CLIENT_VERSION = "33.0.0";
const REPRESENTATIVE_IMAGE_NOTE = "Open image from venue, collection, or Wikimedia Commons metadata.";
const COMMONS_CATEGORY_BANK = {
  art: ["Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg", "Girl_with_a_Pearl_Earring.jpg", "Claude_Monet,_Impression,_soleil_levant.jpg", "The_National_Gallery,_London_-_Trafalgar_Square.jpg", "Rijksmuseum_Amsterdam_ca_1895_-_1900.jpg", "National_Gallery_London_2013_March.jpg"],
  museum: ["British_Museum_Great_Court,_London,_UK_-_Diliff.jpg", "Rijksmuseum_Amsterdam_ca_1895_-_1900.jpg", "National_Gallery_London_2013_March.jpg", "The_Louvre_Museum_in_Paris.jpg", "Metropolitan_Museum_of_Art_entrance_NYC.JPG", "Musee_dOrsay_North_facade.jpg"],
  gallery: ["National_Gallery_London_2013_March.jpg", "Tate_Modern,_London,_England_-_Jan_2016.jpg", "The_National_Gallery,_London_-_Trafalgar_Square.jpg"],
  history: ["Colosseum_in_Rome,_Italy_-_April_2007.jpg", "Athens_Acropolis.jpg", "Pergamonmuseum_Berlin_2008.jpg", "Tower_of_London_viewed_from_the_River_Thames.jpg", "Pompeii_Street.jpg", "British_Museum_Egyptian_Sculpture_Gallery.jpg"],
  green: ["Kew_Gardens_Palm_House,_London_-_July_2009.jpg", "Central_Park_New_York_City_New_York_23_crop.jpg", "Kenrokuen_Kasumigaike_Pond.jpg", "Singapore_Botanic_Gardens_Symphony_Lake.jpg", "Luxembourg_Gardens,_Paris.jpg"],
  sacred: ["Notre_Dame_de_Paris,_East_View_140207_1.jpg", "Westminster_Abbey_-_West_Door.jpg", "Sensoji_2012.JPG", "Kinkaku-ji_the_Golden_Pavilion_in_Kyoto_overlooking_the_lake.jpg", "St_Pauls_Cathedral_from_One_New_Change.jpg"],
  family: ["Science_Museum,_London,_Exhibition_Road_entrance.jpg", "Deutsches_Museum_Muenchen.jpg", "Coney_Island_Amusement_Park_2012.jpg", "Natural_History_Museum_London_Jan_2006.jpg", "Exploratorium_San_Francisco.JPG"],
  stadium: ["Wembley_Stadium_interior.jpg", "Olympiastadion_Berlin_2006.jpg", "Melbourne_Cricket_Ground_-_Australia.jpg", "Allianz_Arena,_Munich.jpg"],
  library: ["New_York_Public_Library_Main_Branch,_Feb_2009.jpg", "Bibliotheque_Sainte-Genevieve_Paris.jpg", "State_Library_of_Victoria_La_Trobe_Reading_Room.jpg", "British_Library_at_night.jpg"],
  market: ["Borough_Market_entrance.jpg", "Tsukiji_outer_market_2018.jpg", "Pike_Place_Market_Entrance.jpg", "Queen_Victoria_Market_Deli_Hall.jpg"],
  public: ["Trafalgar_Square,_London_2_-_Jun_2009.jpg", "Cloud_Gate_Chicago_2010.jpg", "Federation_Square_Melbourne.jpg", "Times_Square,_New_York_City_(HDR).jpg"]
};

const state = {
  venues: [], liveVenues: [], externalVenues: [], results: [], cats: [], eras: [], selectedCats: new Set(), selectedFacets: new Set(), selectedEras: new Set(), loc: null, map: null, mapReady: false, markers: [], userMarker: null, mapPromise: null, visibleLimit: 160, liveFetching: false, cityLiveFetching: false, liveKey: "", cityLiveKeys: new Set(), museumIndexLoading: false, museumIndexLoaded: false, museumIndexCount: 0, fullAtlasCount: 0, artistLiveLoading: false, artistGuides: [], cityCenters: [], geoIndex: { cities: [], countries: [], cityNameCounts: new Map() }, curatorLocked: false, aiCuration: null, imageCache: new Map(), imageLookups: new Set(), radiusOverrideKm: null, effectiveRadiusKm: null, nearbyAutoExpanded: false, activeDetailId: "", dataStats: null, userRatings: {}, externalRatings: {}, refreshMeta: null, dataUpdatedAt: "", ratingCache: new Map(), serverRatings: {}, ratingSubmitBusy: new Set()
};
const els = {};

window.addEventListener("DOMContentLoaded", init);

window.addEventListener("openartlas:preboot-location", e => {
  const loc = e.detail || window.OPENARTLAS_PREBOOT_LOCATION;
  if (!loc || !Number.isFinite(loc.lat) || !Number.isFinite(loc.lon)) return;
  setLocation(loc.lat, loc.lon, loc.accuracy || null);
  activateLocationFirst(true);
  setTimeout(() => liveNearbySearch(true), 300);
});


async function init() {
  window.OPENARTLAS_APP_READY = true;
  bind();
  setDates();
  restoreLocation();
  status(state.loc ? locationText() : "Location off. Tap Use my location. Mobile browsers require this explicit step. If no prompt appears, open the full page.");
  const data = await loadData();
  state.aiCuration = data.aiCuration || window.OPENARTLAS_AI_CURATION || null;
  state.dataStats = buildDataStats(data);
  state.userRatings = {};
  state.externalRatings = normalizeExternalRatings(data.externalRatings || {});
  state.refreshMeta = data.refreshMeta || buildRefreshMeta(data);
  state.dataUpdatedAt = data.updatedAt || "";
  state.fullAtlasCount = Number(data.coverage?.fullAtlasVenues || data.coverage?.loadedVenues || 0);
  state.cityCenters = (data.cityCenters || []).map(normalizeCityCenter).filter(Boolean);
  state.artistGuides = normalizeArtistGuides(data.artistGuides || []);
  state.venues = (data.venues || []).map(normalizeVenue).filter(Boolean);
  buildControls();
  bindEvents();
  initPrivacyControls();
  activateLocationFirst(false);
  updateCoverage();
  renderArtistChips();
  runSearch();
  scheduleOptionalScaleLoad();
  setTimeout(initLocationGate, 90);
  setTimeout(initMap, 50);
  window.openARTlasDebug = { parseQuery, scoreAll: runSearch, venues: state.venues, state };
}

function bind() {
  const ids = ["query", "city", "startDate", "endDate", "audience", "radiusKm", "sortMode", "categoryFilters", "eraFilters", "categoryLegend", "results", "topSpots", "resultCount", "freeCount", "closedCount", "nearbyCount", "cityCount", "downloadAll", "freeOnly", "openOnly", "nearOnly", "imageOnly", "liveOnly", "mapCanvas", "locateMe", "clearLocation", "liveSearchButton", "liveNearby", "locationStatus", "resetButton", "coverageText", "refreshStats", "mobileNearMe", "mobileIcs", "loadMuseumIndex", "scaleStatus", "cityLiveButton", "artistTrailPanel", "artistTrailSummary", "artistTrailList", "artistTrailChips", "artistLiveButton", "heroStart", "heroSecondary", "heroPicasso", "startNearMe", "secondaryOnly", "curatorPrompt", "curatorAsk", "curatorPlan", "curatorOutput", "mobileCurator", "locationGate", "gateUseLocation", "gateWorldMode", "heroAdSlot", "privacyDock", "consentEssential", "consentAds", "privacySettings", "detailDrawer", "detailBackdrop", "detailClose", "detailContent", "backTop", "locationPrompt", "locationPromptUse", "locationPromptWorld", "openFullPage", "gateDiagnostic", "refreshStatsText", "refreshStatsDetail"];
  ids.forEach(id => { els[id] = document.getElementById(id); });
  els.liveSearchButton = els.liveSearchButton || els.liveNearby;
  if (els.openFullPage) {
    try { els.openFullPage.href = window.location.href; } catch (_) {}
  }
}

function setDates() {
  const d = new Date();
  els.startDate.value = iso(d);
  els.endDate.value = iso(addDays(d, 3));
}

async function loadData() {
  if (window.OPENARTLAS_DATA) {
    const data = window.OPENARTLAS_DATA;
    data.aiCuration = window.OPENARTLAS_AI_CURATION || data.aiCuration || null;
    data.externalRatings = window.OPENARTLAS_EXTERNAL_RATINGS || window.OPENARTLAS_RATINGS || data.externalRatings || {};
    data.refreshMeta = window.OPENARTLAS_REFRESH_META || data.refreshMeta || null;
    return data;
  }
  const candidates = ["./public/data/venues.generated.json", "./public/data/venues.seed.json", "./data/venues.generated.json", "./data/venues.seed.json"];
  for (const url of candidates) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (r.ok) {
        const data = await r.json();
        data.aiCuration = await loadAiCuration();
        data.externalRatings = await loadJsonCandidates(["./public/data/ratings.imported.json", "./public/data/ratings.external.json", "./data/ratings.imported.json", "./data/ratings.external.json"]) || data.externalRatings || {};
        data.refreshMeta = await loadJsonCandidates(["./public/data/refresh-meta.json", "./data/refresh-meta.json"]) || data.refreshMeta || null;
        return data;
      }
    } catch (_) {}
  }
  return { venues: [], aiCuration: await loadAiCuration(), externalRatings: await loadImportedRatings(), refreshMeta: null };
}

async function loadJsonCandidates(urls) {
  for (const url of urls) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (r.ok) return await r.json();
    } catch (_) {}
  }
  return null;
}

async function loadAiCuration() {
  if (window.OPENARTLAS_AI_CURATION) return window.OPENARTLAS_AI_CURATION;
  for (const url of ["./public/data/ai-curation.generated.json", "./data/ai-curation.generated.json"]) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (r.ok) return await r.json();
    } catch (_) {}
  }
  return null;
}

async function loadImportedRatings() {
  if (window.OPENARTLAS_RATINGS) return window.OPENARTLAS_RATINGS;
  for (const url of ["./public/data/ratings.imported.json", "./data/ratings.imported.json"]) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (r.ok) return await r.json();
    } catch (_) {}
  }
  return { ratings: [] };
}

function normalizeImportedRatings(raw) {
  const rows = Array.isArray(raw) ? raw : (raw?.ratings || []);
  const map = new Map();
  for (const row of rows) {
    if (!row || !row.venueId) continue;
    const score = Number(row.score || row.rating || row.value);
    const count = Number(row.count || row.reviewCount || 0);
    if (!Number.isFinite(score) || score <= 0) continue;
    map.set(row.venueId, {
      score: Math.max(0, Math.min(5, score)),
      count: Number.isFinite(count) && count > 0 ? count : 0,
      source: row.source || row.sourceName || "openARTlas score",
      sourceUrl: row.sourceUrl || row.url || "",
      updatedAt: row.updatedAt || ""
    });
  }
  return map;
}

function isLowDetailRecord(v) {
  const text = String([v?.summary, v?.masterIndexNote, v?.dataTier, ...(v?.tags || [])].join(" "));
  return /openstreetmap museum index|secondary museum point|verify current hours|should be verified|atlas-only|museum or gallery in the seed graph/i.test(text);
}

function normalizeVenue(v) {
  const lat = Number(v.lat);
  const lon = Number(v.lon ?? v.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || !v.title) return null;
  const cats = uniq((v.categories || []).map(normCat)).filter(Boolean);
  const titleKey = norm(v.title);
  if (/\bpark\b/.test(titleKey) && !cats.includes("park")) cats.push("park");
  if (/\bgarden|gardens\b/.test(titleKey) && !cats.includes("garden")) cats.push("garden");
  if (/\bstadium|arena\b/.test(titleKey) && !cats.includes("stadium")) cats.push("stadium");
  if (/\bmemorial\b/.test(titleKey) && !cats.includes("memorial")) cats.push("memorial");
  const eras = uniq((v.eras || []).map(normKey).filter(Boolean));
  const region = normKey(v.region || regionFor(v.country));
  const website = validUrl(v.officialSite || v.website || v.bookingUrl || "") ? (v.officialSite || v.website || v.bookingUrl || "") : "";
  const providedHours = Boolean(v.weeklyHours && typeof v.weeklyHours === "object" && Object.keys(v.weeklyHours).length);
  const masterIndex = normalizeMasterIndex(v.masterIndex || [], v.artists || []);
  const keyNames = normalizeMasterIndex(v.keyNames || [], []);
  const masterWorks = normalizeMasterWorks(collectMasterWorkGroups(v), v.spotlightWorks || []);
  const workArtists = masterWorks.flatMap(g => [g.master, ...(g.works || []).map(w => w.artist)].filter(Boolean));
  const workSources = masterWorks.flatMap(g => (g.works || []).flatMap(w => [w.source, w.imageUrl, w.imageSource].filter(Boolean)));
  const freeEvents = normalizeEvents(v.freeEvents || v.events || []);
  const lowDetail = isLowDetailRecord(v);
  const hasHours = v.weeklyHours && Object.keys(v.weeklyHours || {}).length > 0;
  const out = {
    ...v,
    id: v.id || slug(`${v.title}-${v.city}`),
    title: v.title,
    city: v.city || "Unknown city",
    country: v.country || "Unknown country",
    address: v.address || `${v.city || ""}, ${v.country || ""}`,
    lat, lon,
    region,
    categories: cats.length ? cats : ["museum"],
    eras: eras.length ? eras : ["modern"],
    artists: uniq([...(v.artists || []), ...masterIndex.map(x => x.name), ...keyNames.map(x => x.name), ...workArtists, ...freeEvents.flatMap(e => e.performers || [])]),
    masterIndex,
    keyNames,
    masterWorks,
    masterIndexStatus: masterIndex.length ? (v.masterIndexStatus || "ready") : "none",
    masterIndexNote: v.masterIndexNote || "",
    aliases: uniq([...(v.aliases || []), v.title, `${v.title} ${v.city}`, v.city]),
    weeklyHours: lowDetail && !hasHours ? {} : normalizeHours(v.weeklyHours, cats),
    hoursUnknown: v.hoursUnknown === true || !providedHours || (lowDetail && !hasHours),
    dataTier: lowDetail ? "atlas" : (v.dataTier || "launch"),
    priceText: v.priceText || v.admissionText || v.ticketText || "",
    priceUnknown: !(Array.isArray(v.priceRules) && v.priceRules.length) && !(v.priceText || v.admissionText || v.ticketText),
    closedDates: v.closedDates || [],
    closureWindows: v.closureWindows || [],
    priceRules: normalizeRules(v.priceRules || v.freeRules || [], website),
    exhibitions: v.exhibitions || [],
    freeEvents,
    spotlightWorks: v.spotlightWorks || [],
    worksByMaster: masterWorks,
    masterWorks,
    sourceLinks: uniq([...(v.sourceLinks || []), website, v.bookingUrl, v.image?.sourceUrl, ...workSources, ...freeEvents.map(e => e.source || e.url)].filter(validUrl)).filter(isUsefulSource),
    confidence: Number(v.confidence || v.dataConfidence || 0.66),
    prominence: Number(v.prominence || 60),
    officialSite: website,
    bookingUrl: v.bookingUrl || website,
    contact: normalizeContact(v, website),
    social: normalizeSocial(v),
    peopleTags: uniq([...(v.peopleTags || []), ...(v.artists || []), ...masterNames({ masterIndex, keyNames, artists: v.artists || [] })]).slice(0, 12),
    clusterTags: uniq([...(v.clusterTags || []), ...(v.eras || [])]).slice(0, 12),
    teaser: v.teaser || "",
    tags: v.tags || []
  };
  out.blob = norm([out.id, out.title, out.city, out.country, out.region, REG[out.region], out.address, out.summary, (out.categories || []).join(" "), (out.categories || []).map(catLabel).join(" "), (out.eras || []).join(" "), (out.artists || []).join(" "), masterNames(out).join(" "), workBlob(out), (out.exhibitions || []).map(e => [e.title, ...(e.artists || [])].join(" ")).join(" "), (out.freeEvents || []).map(e => [e.title, e.venueName, ...(e.performers || [])].join(" ")).join(" "), (out.spotlightWorks || []).map(w => [w.title, w.artist, w.valueNote].join(" ")).join(" "), (out.aliases || []).join(" ")].join(" "));
  return out;
}

function normalizeRules(rules, source) {
  if (!Array.isArray(rules)) return [];
  return rules.map(rule => ({
    ...rule,
    type: rule.type || "always",
    dayOfWeek: rule.weekday != null ? [Number(rule.weekday)] : rule.dayOfWeek,
    audiences: rule.audiences || rule.audience || ["all"],
    source: rule.source || source || "",
    label: rule.label || "Free access window",
    scope: rule.scope || "admission",
    confidence: Number(rule.confidence || 0.68)
  }));
}


function normalizeEvents(events) {
  if (!Array.isArray(events)) return [];
  return events.map(e => ({
    id: e.id || slug(`${e.title || "event"}-${e.start || e.date || "date"}`),
    title: e.title || e.name || "Free event",
    type: e.type || e.category || "event",
    start: e.start || e.date || "",
    end: e.end || e.start || e.date || "",
    time: e.time || "",
    location: e.location || e.venueName || "",
    priceText: e.priceText || (e.isFree || e.free ? "Free admission" : "Check official page"),
    free: e.free !== false && (e.isFree !== false),
    performers: Array.isArray(e.performers) ? e.performers : [],
    source: e.source || e.url || "",
    url: e.url || e.source || "",
    note: e.note || "Verify current programme and capacity on the official page."
  })).filter(e => e.title && e.start && e.free && goodUrl(e.source || e.url));
}

function activeFreeEvents(v, start, end) {
  return (v.freeEvents || []).filter(e => overlap(parseDate(e.start), parseDate(e.end || e.start), start, end));
}

function normalizeContact(v, website = "") {
  const c = { ...(v.contact || {}) };
  const pairs = {
    phone: v.phone || v.telephone || v["contact:phone"],
    email: v.email || v["contact:email"],
    contactUrl: v.contactUrl || v["contact:website"] || website || v.officialSite || v.website
  };
  for (const [k, val] of Object.entries(pairs)) if (!c[k] && val) c[k] = String(val).trim();
  for (const k of Object.keys(c)) if (!c[k]) delete c[k];
  return c;
}
function normalizeSocial(v) {
  const s = { ...(v.social || {}) };
  const pairs = {
    instagram: v.instagram || v["contact:instagram"],
    facebook: v.facebook || v["contact:facebook"],
    youtube: v.youtube || v["contact:youtube"],
    linkedin: v.linkedin || v["contact:linkedin"],
    x: v.x || v.twitter || v["contact:twitter"]
  };
  for (const [k, val] of Object.entries(pairs)) if (!s[k] && val && validUrl(val)) s[k] = String(val).trim();
  for (const k of Object.keys(s)) if (!validUrl(s[k])) delete s[k];
  return s;
}
function contactLinks(v) {
  const c = v?.contact || {};
  const rows = [];
  if (c.phone) rows.push({ label: "Phone", value: c.phone, href: `tel:${String(c.phone).replace(/[^+0-9]/g, "")}` });
  if (c.email) rows.push({ label: "Email", value: c.email, href: `mailto:${c.email}` });
  if (validUrl(c.contactUrl)) rows.push({ label: "Contact", value: cleanSourceLabel(c.contactUrl), href: c.contactUrl });
  return rows;
}
function socialLinks(v) {
  const s = v?.social || {};
  const labels = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", linkedin: "LinkedIn", x: "X" };
  return Object.entries(labels).filter(([k]) => validUrl(s[k])).map(([k, label]) => ({ label, href: s[k] }));
}
function contactMarkup(v) {
  const contacts = contactLinks(v);
  const socials = socialLinks(v);
  if (!contacts.length && !socials.length) return "";
  const c = contacts.map(x => `<a href="${esc(x.href)}" target="${x.href.startsWith("http") ? "_blank" : "_self"}" rel="noopener"><span>${esc(x.label)}</span><strong>${esc(x.value)}</strong></a>`).join("");
  const so = socials.map(x => `<a href="${esc(x.href)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join("");
  return `<section class="detail-section contact-card"><span>Contact and socials</span><div class="contact-grid">${c}</div>${so ? `<div class="social-row">${so}</div>` : ""}</section>`;
}

function collectMasterWorkGroups(v) {
  const groups = [];
  const pushGroup = (master, works) => {
    if (!master || !Array.isArray(works) || !works.length) return;
    groups.push({ master, works });
  };
  if (Array.isArray(v.masterWorks)) groups.push(...v.masterWorks);
  if (Array.isArray(v.worksByMaster)) groups.push(...v.worksByMaster);
  if (v.artworksByMaster && typeof v.artworksByMaster === "object") {
    for (const [master, works] of Object.entries(v.artworksByMaster)) pushGroup(master, works);
  }
  return groups;
}
function validUrl(value) {
  try {
    const u = new URL(String(value || "").trim());
    return u.protocol === "http:" || u.protocol === "https:";
  } catch (_) { return false; }
}
function isUsefulSource(value) {
  const s = String(value || "");
  if (!validUrl(s)) return false;
  if (/openstreetmap\.org\/search\?/i.test(s)) return false;
  if (/wikidata\.org\/w\/index\.php\?search=/i.test(s)) return false;
  return true;
}

function normalizeMasterIndex(index, fallbackArtists = []) {
  const raw = Array.isArray(index) && index.length ? index : [];
  const rows = raw.map(item => {
    const name = typeof item === "string" ? item : item?.name;
    if (!name || !String(name).trim()) return null;
    return {
      name: String(name).trim(),
      signal: typeof item === "string" ? "seed" : item.signal || "seed",
      note: typeof item === "string" ? "Collection signal. Verify current display before booking." : item.note || "Collection signal. Verify current display before booking.",
      source: typeof item === "string" ? "" : item.source || ""
    };
  }).filter(Boolean);
  const seen = new Set();
  return rows.filter(row => {
    const k = norm(row.name);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function normalizeMasterWorks(groups, spotlight = []) {
  const byMaster = new Map();
  const addWork = (master, raw = {}) => {
    const title = raw?.title || raw?.name;
    if (!title) return;
    const imageObject = raw.image && typeof raw.image === "object" ? raw.image : null;
    const imageString = typeof raw.image === "string" ? raw.image : "";
    const imageUrl = raw.imageUrl || raw.thumbnail || imageString || imageObject?.url || "";
    const imageSource = raw.imageSource || imageObject?.sourceUrl || raw.sourceUrl || "";
    const artist = raw.artist || master || "Unknown artist";
    const row = {
      title: String(title).trim(),
      artist: String(artist).trim(),
      date: raw.date || raw.year || "",
      medium: raw.medium || "",
      source: raw.source || raw.url || imageSource || "",
      imageSource,
      imageUrl,
      imageCredit: raw.imageCredit || raw.credit || imageObject?.credit || "Open image source where available",
      imageLicense: raw.imageLicense || raw.license || imageObject?.license || "",
      valueNote: raw.valueNote || raw.note || "Collection highlight. Verify current display before travel.",
      rights: raw.rights || raw.rightsNote || (imageUrl ? "Open image where available; verify license before reuse." : "Image restricted or not available.")
    };
    const key = master || artist || "Works to know";
    if (!byMaster.has(key)) byMaster.set(key, []);
    const arr = byMaster.get(key);
    if (!arr.some(w => norm(w.title) === norm(row.title) && norm(w.artist) === norm(row.artist))) arr.push(row);
  };
  for (const g of groups || []) {
    if (!g) continue;
    const master = typeof g === "string" ? g : (g.master || g.name || g.artist || "Works to know");
    if (Array.isArray(g.works)) for (const w of g.works) addWork(master, w);
  }
  for (const w of spotlight || []) addWork(w.artist || "Works to know", w);
  return [...byMaster.entries()].map(([master, works]) => ({ master, works: works.slice(0, 6) })).filter(g => g.works.length);
}
function workBlob(v) {
  return (v.masterWorks || []).map(g => [g.master, ...(g.works || []).map(w => [w.title, w.artist, w.date, w.valueNote].join(" "))].join(" ")).join(" ");
}
function workSources(v) {
  return uniq((v.masterWorks || []).flatMap(g => (g.works || []).flatMap(w => [w.source, w.imageUrl].filter(Boolean))));
}

function normalizeWorksByMaster(raw, spotlight = []) {
  const groups = [];
  const push = (master, works) => {
    if (!master || !Array.isArray(works) || !works.length) return;
    groups.push({
      master: String(master).trim(),
      works: works.map(w => ({
        title: String(w.title || w.name || "Collection route").trim(),
        date: w.date || w.year || "",
        medium: w.medium || w.type || "",
        imageUrl: w.imageUrl || w.image || "",
        imageCredit: w.imageCredit || w.credit || "",
        imageLicense: w.imageLicense || w.license || "",
        source: w.source || w.sourceUrl || "",
        valueNote: w.valueNote || w.note || "Verify current display before booking."
      })).filter(w => w.title)
    });
  };
  if (Array.isArray(raw)) {
    for (const g of raw) {
      if (typeof g === "string") push(g, [{ title: `${g} collection route` }]);
      else push(g.master || g.artist || g.name, g.works || g.items || []);
    }
  } else if (raw && typeof raw === "object") {
    for (const [master, works] of Object.entries(raw)) push(master, Array.isArray(works) ? works : []);
  }
  for (const w of spotlight || []) push(w.artist || w.master, [w]);
  const by = new Map();
  for (const g of groups) {
    const key = norm(g.master);
    if (!key) continue;
    if (!by.has(key)) by.set(key, { master: g.master, works: [] });
    const row = by.get(key);
    const seen = new Set(row.works.map(x => norm(x.title)));
    for (const w of g.works) {
      const k = norm(w.title);
      if (!k || seen.has(k)) continue;
      row.works.push(w);
      seen.add(k);
    }
  }
  return [...by.values()].filter(g => g.works.length).slice(0, 10);
}
function workGroups(v) { return v.worksByMaster || []; }
function worksText(v) {
  return workGroups(v).map(g => [g.master, ...(g.works || []).map(w => [w.title, w.date, w.medium, w.valueNote].filter(Boolean).join(" "))].join(" ")).join(" ");
}
function rightsText(w) {
  if (w.imageLicense) return w.imageLicense;
  if (w.imageUrl) return "Open image candidate. Verify source license before production reuse.";
  return "Open image not available.";
}
function worksRail(v) {
  const groups = workGroups(v).filter(g => g.works && g.works.length).slice(0, 4);
  if (!groups.length) return "";
  const cards = groups.flatMap(g => (g.works || []).slice(0, 3).map(w => ({ master: g.master, ...w }))).slice(0, 10);
  if (!cards.length) return "";
  return `<section class="works-rail" aria-label="Works and masters"><div class="works-head"><span>Works to know</span><strong>${esc(groups.map(g => g.master).slice(0, 4).join(" · "))}</strong></div><div class="works-strip">${cards.map(w => `<article class="mini-work">${w.imageUrl ? `<img src="${esc(w.imageUrl)}" alt="${esc(w.title)}" loading="lazy" onerror="this.remove();this.closest('.mini-work').classList.add('no-thumb')">` : ``}<div><b>${esc(w.title)}</b><span>${esc(w.master)}${w.date ? " · " + esc(w.date) : ""}${w.medium ? " · " + esc(w.medium) : ""}</span><em>${esc(w.valueNote || "Verify current display before booking.")}</em><small>${esc(rightsText(w))}</small></div></article>`).join("")}</div></section>`;
}

function masterNames(v) {
  const direct = [
    ...(v.peopleTags || []),
    ...(v.masterIndex || []).map(x => typeof x === "string" ? x : x.name),
    ...(v.keyNames || []).map(x => typeof x === "string" ? x : x.name)
  ].filter(Boolean);
  return uniq(direct.length ? direct : (v.artists || []));
}
function displayNames(v) {
  return masterNames(v).filter(name => !/\b(makers?|artists?|collections?|institutions?|historians?|teams?)\b/i.test(name));
}
function nameIndexLabel(v) {
  const cats = new Set(v.categories || []);
  if (cats.has("art") || cats.has("gallery") || cats.has("public-art")) return "Artists to see";
  if (cats.has("science") || cats.has("natural-history")) return "Scientists to know";
  if (cats.has("literature")) return "Writers to know";
  if (cats.has("music")) return "Composers to know";
  return "Names to know";
}

function normalizeHours(hours, cats) {
  if (hours && typeof hours === "object" && Object.keys(hours).length) return hours;
  return {};
}

function activeFacetKeys() {
  return CAT_FACET_ORDER.filter(k => (CAT_FACETS[k]?.cats || []).some(c => state.cats.includes(c)));
}
function selectedCatsFromFacets() {
  const active = state.selectedFacets instanceof Set ? state.selectedFacets : new Set(activeFacetKeys());
  const cats = new Set();
  for (const k of active) for (const c of CAT_FACETS[k]?.cats || []) if (state.cats.includes(c)) cats.add(c);
  if (active.size === activeFacetKeys().length) return new Set(state.cats);
  return cats;
}
function facetKeyForVenue(v) {
  const cats = v.categories || [];
  for (const k of CAT_FACET_ORDER) if ((CAT_FACETS[k]?.cats || []).some(c => cats.includes(c))) return k;
  return "art";
}
function primaryFacetLabel(v) {
  const k = facetKeyForVenue(v);
  return CAT_FACETS[k]?.label || catLabel((v.categories || ["art"])[0]);
}
function isSecondaryVenue(v) {
  const tags = new Set(v.tags || []);
  if (tags.has("live-osm") || tags.has("scale-mode") || tags.has("osm-museum-index") || tags.has("live-city") || tags.has("discovery-layer")) return true;
  if ((v.prominence || 0) <= 72) return true;
  const cats = new Set(v.categories || []);
  return ["gallery", "public-art", "market", "library", "garden", "viewpoint", "memorial"].some(c => cats.has(c));
}
function isDiscoveryLayer(v) {
  const tags = new Set(v.tags || []);
  return tags.has("discovery-layer") || tags.has("live-city-layer");
}

function buildControls() {
  const allVenues = state.venues;
  state.geoIndex = buildGeoIndex([...allVenues, ...state.cityCenters.map(centerToGeoStub)]);
  state.cats = uniq(allVenues.flatMap(v => v.categories)).sort((a, b) => catLabel(a).localeCompare(catLabel(b)));
  state.eras = uniq(allVenues.flatMap(v => v.eras)).sort();
  state.selectedFacets = new Set(activeFacetKeys());
  state.selectedCats = selectedCatsFromFacets();
  state.selectedEras = new Set(state.eras);
  const cities = uniq([...allVenues.map(v => `${v.city}, ${v.country}`), ...state.cityCenters.map(c => `${c.city}, ${c.country}`)]).sort((a, b) => a.localeCompare(b));
  const regionOptions = [
    ["region:west", "West, Europe plus North America"], ["region:europe", "Europe"], ["region:north-america", "North America"], ["region:apac", "APAC"], ["region:anz", "Australia and New Zealand"]
  ];
  els.city.innerHTML = [`<option value="">World mode</option>`, `<option value="__nearby">Near me</option>`, ...regionOptions.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`), ...cities.map(c => `<option value="${esc(c)}">${esc(c)}</option>`)].join("");
  els.audience.innerHTML = Object.entries(AUD).map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");
  els.categoryFilters.innerHTML = activeFacetKeys().map(facetChip).join("");
  els.eraFilters.innerHTML = state.eras.map(e => chip(e, title(e), eraColor(e), "era")).join("");
  renderCategoryLegend();
}

function renderCategoryLegend() {
  if (!els.categoryLegend) return;
  els.categoryLegend.innerHTML = CAT_FACET_ORDER.map(k => {
    const f = CAT_FACETS[k];
    return `<span class="legend-pill" style="--cat:${f.color}">${categoryIcon(k)}${esc(f.label)}</span>`;
  }).join("");
}

function buildGeoIndex(venues) {
  const cityMap = new Map();
  const counts = new Map();
  const countrySet = new Set();
  for (const v of venues) {
    const city = v.city || "";
    const country = v.country || "";
    if (!city) continue;
    const normCity = norm(city);
    const normFull = norm(`${city} ${country}`);
    const value = `${city}, ${country}`;
    cityMap.set(value, { city, country, value, normCity, normFull, aliases: geoAliasesFor(city, country) });
    if (country) countrySet.add(country);
  }
  for (const row of cityMap.values()) counts.set(row.normCity, (counts.get(row.normCity) || 0) + 1);
  return { cities: [...cityMap.values()].sort((a, b) => b.normFull.length - a.normFull.length), countries: [...countrySet].map(country => ({ country, normCountry: norm(country) })).sort((a, b) => b.normCountry.length - a.normCountry.length), cityNameCounts: counts };
}

function geoAliasesFor(city, country) {
  const n = norm(city);
  const out = [];
  for (const [alias, target] of Object.entries(CITY_ALIAS)) if (target === n) out.push(norm(alias));
  if (country === "United States" && n === "new york") out.push("nyc", "manhattan");
  if (country === "United States" && n === "washington dc") out.push("dc", "washington");
  if (country === "United States" && n === "los angeles") out.push("la");
  if (country === "United States" && n === "san francisco") out.push("sf");
  if (country === "Hong Kong" && n === "hong kong") out.push("hk");
  if (country === "Singapore" && n === "singapore") out.push("sg");
  return uniq(out);
}

function detectGeo(raw) {
  const nraw = ` ${norm(raw)} `;
  const detected = { cities: [], countries: [], terms: [] };
  if (!nraw.trim()) return detected;
  for (const row of state.geoIndex.cities || []) {
    const uniqueCity = (state.geoIndex.cityNameCounts?.get(row.normCity) || 0) === 1;
    const cityHit = uniqueCity && phraseHit(nraw, row.normCity);
    const fullHit = phraseHit(nraw, row.normFull) || phraseHit(nraw, norm(`${row.city}, ${row.country}`));
    const aliasHit = (row.aliases || []).some(a => phraseHit(nraw, a));
    if (fullHit || cityHit || aliasHit) {
      detected.cities.push(row.value);
      detected.terms.push(row.normCity, row.normFull, ...(row.aliases || []));
    }
  }
  if (!detected.cities.length) {
    for (const row of state.geoIndex.countries || []) if (phraseHit(nraw, row.normCountry)) { detected.countries.push(row.country); detected.terms.push(row.normCountry); }
  }
  detected.cities = uniq(detected.cities);
  detected.countries = uniq(detected.countries);
  detected.terms = uniq(detected.terms);
  return detected;
}

function phraseHit(haystack, phrase) {
  return Boolean(phrase && haystack.includes(` ${phrase} `));
}

function locationButtonHandler(e) {
  if (e?.type === "touchend") e.preventDefault();
  if (els.query && !els.query.value.trim()) els.query.value = "near me free";
  requestLocation(false);
}

function bindEvents() {
  [els.query, els.city, els.startDate, els.endDate, els.audience, els.radiusKm, els.sortMode, els.freeOnly, els.openOnly, els.nearOnly, els.imageOnly, els.liveOnly, els.secondaryOnly].filter(Boolean).forEach(el => {
    el.addEventListener("input", () => { state.visibleLimit = 160; state.curatorLocked = false; runSearch(); });
    el.addEventListener("change", () => { state.visibleLimit = 160; state.curatorLocked = false; runSearch(); });
  });
  els.categoryFilters.addEventListener("click", e => toggleChip(e, "cat"));
  els.eraFilters.addEventListener("click", e => toggleChip(e, "era"));
  els.results.addEventListener("click", handleClick);
  els.topSpots.addEventListener("click", handleClick);
  els.curatorOutput?.addEventListener("click", handleClick);
  els.detailContent?.addEventListener("click", handleClick);
  els.downloadAll?.addEventListener("click", () => downloadItinerary(state.results.slice(0, 12)));
  [els.locateMe, els.gateUseLocation, els.locationPromptUse].filter(Boolean).forEach(button => {
    button.addEventListener("click", locationButtonHandler);
    button.addEventListener("touchend", locationButtonHandler, { passive: false });
  });
  els.gateWorldMode?.addEventListener("click", () => { hideLocationGate(); hideLocationPrompt(false); rememberLocationChoice("world"); status("World mode. Use Start near me anytime."); runSearch(); });
  els.locationPromptWorld?.addEventListener("click", () => { hideLocationPrompt(false); rememberLocationChoice("world"); status("World mode. Start near me remains available anytime."); runSearch(); });
  els.clearLocation?.addEventListener("click", clearLoc);
  els.liveSearchButton?.addEventListener("click", () => liveNearbySearch(false));
  els.resetButton?.addEventListener("click", resetSearch);
  els.mobileNearMe?.addEventListener("click", () => { els.query.value = "near me free"; document.getElementById("nearby")?.scrollIntoView({ behavior: "smooth", block: "center" }); requestLocation(false); });
  els.startNearMe?.addEventListener("click", () => { document.getElementById("nearby")?.scrollIntoView({ behavior: "smooth", block: "center" }); requestLocation(false); });
  els.mobileIcs?.addEventListener("click", () => downloadItinerary(state.results.slice(0, 8)));
  els.mobileCurator?.addEventListener("click", () => document.getElementById("curatorPanel")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  els.curatorAsk?.addEventListener("click", askCurator);
  els.curatorPlan?.addEventListener("click", () => renderCuratorPlan(buildCuratorPlan(els.curatorPrompt?.value || els.query?.value || ""), "Day plan"));
  els.curatorPrompt?.addEventListener("keydown", e => { if (e.key === "Enter") askCurator(); });
  els.loadMuseumIndex?.addEventListener("click", () => loadGlobalMuseumIndex(false));
  els.cityLiveButton?.addEventListener("click", () => liveCitySearch(false));
  els.artistLiveButton?.addEventListener("click", () => liveArtistSearch(false));
  els.privacySettings?.addEventListener("click", showPrivacyDock);
  els.detailClose?.addEventListener("click", closeDetail);
  els.detailBackdrop?.addEventListener("click", closeDetail);
  els.backTop?.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: "smooth" }); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeDetail(); });
  els.consentEssential?.addEventListener("click", () => setPrivacyConsent({ seen: true, ads: false }));
  els.consentAds?.addEventListener("click", () => setPrivacyConsent({ seen: true, ads: true }));
  els.heroStart?.addEventListener("click", () => { els.query.value = "near me free"; requestLocation(false); });
  els.heroSecondary?.addEventListener("click", () => { els.query.value = "secondary venues near me"; if (els.secondaryOnly) els.secondaryOnly.checked = true; document.querySelector("#nearby")?.scrollIntoView({ behavior: "smooth", block: "center" }); if (state.loc) liveNearbySearch(false); else requestLocation(false); runSearch(); });
  els.heroPicasso?.addEventListener("click", () => { els.query.value = "top 10 Picasso"; document.querySelector("#artistTrailPanel")?.scrollIntoView({ behavior: "smooth", block: "center" }); runSearch(); });
  els.artistTrailChips?.addEventListener("click", e => {
    const b = e.target.closest("button[data-artist-query]");
    if (!b) return;
    els.query.value = b.dataset.artistQuery;
    document.querySelector("#search")?.scrollIntoView({ behavior: "smooth", block: "center" });
    runSearch();
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-query]");
    if (!b) return;
    els.query.value = b.dataset.query || "";
    if (/near me/.test(norm(els.query.value)) && !state.loc) requestLocation(false);
    else runSearch();
  });
}

function toggleChip(e, type) {
  const b = e.target.closest("button[data-value], button[data-facet]");
  if (!b) return;
  if (type === "cat" && b.dataset.facet) {
    const val = b.dataset.facet;
    state.selectedFacets.has(val) ? state.selectedFacets.delete(val) : state.selectedFacets.add(val);
    state.selectedCats = selectedCatsFromFacets();
    b.classList.toggle("active", state.selectedFacets.has(val));
    state.visibleLimit = 160;
    runSearch();
    return;
  }
  const set = type === "cat" ? state.selectedCats : state.selectedEras;
  const val = b.dataset.value;
  set.has(val) ? set.delete(val) : set.add(val);
  b.classList.toggle("active", set.has(val));
  state.visibleLimit = 160;
  runSearch();
}

function resetSearch() {
  els.query.value = "";
  els.city.value = "";
  els.freeOnly.checked = false;
  els.openOnly.checked = false;
  els.nearOnly.checked = false;
  els.imageOnly.checked = false;
  els.liveOnly.checked = false;
  els.sortMode.value = "smart";
  state.selectedFacets = new Set(activeFacetKeys());
  state.selectedCats = selectedCatsFromFacets();
  state.selectedEras = new Set(state.eras);
  if (els.secondaryOnly) els.secondaryOnly.checked = false;
  document.querySelectorAll(".chip").forEach(b => b.classList.add("active"));
  runSearch();
}

function runSearch() {
  const audience = els.audience.value || "all";
  const parsed = parseQuery(els.query.value || "");
  const start = pickStart();
  const end = pickEnd();
  const geo = els.city.value || "";
  const nearActive = Boolean(parsed.near || geo === "__nearby" || els.nearOnly.checked);
  if (nearActive && !state.loc) { status("Tap Use my location. If no mobile permission sheet appears, open the full page or search by city."); showLocationPrompt(locationSecureContext() ? "ready" : "error"); }
  state.radiusOverrideKm = null;
  state.effectiveRadiusKm = effectiveRadiusKm(parsed);
  state.nearbyAutoExpanded = false;
  state.results = computeResults(parsed, start, end, audience, geo, nearActive);
  if (nearActive && state.loc && state.results.length === 0) {
    const base = effectiveRadiusKm(parsed);
    const steps = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 20000].filter(k => k > base);
    for (const kmValue of steps) {
      state.radiusOverrideKm = kmValue;
      state.effectiveRadiusKm = kmValue;
      state.results = computeResults(parsed, start, end, audience, geo, nearActive);
      if (state.results.length) {
        state.nearbyAutoExpanded = true;
        status(`No culture match inside ${formatKm(base)}. Expanded nearby scan to ${formatKm(kmValue)}.`);
        els.locationStatus?.classList.add("location-status-expanded");
        break;
      }
    }
    if (!state.results.length) {
      state.results = nearestFallbackResults(start, end, audience, 1);
      if (state.results.length) {
        const far = Math.ceil(state.results[0].distanceKm || 0);
        state.radiusOverrideKm = Math.max(far, base);
        state.effectiveRadiusKm = state.radiusOverrideKm;
        state.nearbyAutoExpanded = true;
        status(`No exact nearby match inside ${formatKm(base)}. Showing the closest named culture venue at ${formatKm(far)}.`);
        els.locationStatus?.classList.add("location-status-expanded");
      }
    }
  } else {
    els.locationStatus?.classList.remove("location-status-expanded");
  }
  renderStats();
  renderTop(audience);
  renderArtistGuide(parsed, start, end, audience);
  renderCuratorBrief(parsed, start, end, audience);
  maybeOfferLiveSearch(parsed);
  renderResults(start, end, audience);
  renderMapMarkers();
}

function computeResults(parsed, start, end, audience, geo, nearActive) {
  return allVenues().map(v => {
    const s = score(v, parsed, start, end, audience, geo, nearActive);
    return s ? { venue: v, ...s } : null;
  }).filter(Boolean).sort(compare);
}

function nearestFallbackResults(start, end, audience, minCount = 1) {
  if (!state.loc) return [];
  const preferredCats = new Set(state.selectedCats || []);
  const rows = allVenues()
    .filter(v => !isDiscoveryLayer(v))
    .filter(v => !preferredCats.size || (v.categories || []).some(c => preferredCats.has(c)))
    .map(v => {
      const distanceKm = km(state.loc.lat, state.loc.lon, v.lat, v.lon);
      const open = getOpen(v, start, end);
      const free = getFree(v, start, end, audience);
      const budget = getBudget(v, audience);
      const quality = (v.prominence || 0) * .2 + (v.confidence || .5) * 10 + (free.hasFree ? 20 : 0) + (open.anyOpen ? 8 : 0);
      return { venue: v, score: quality - Math.min(distanceKm, 5000) * .05, open, free, budget, distanceKm, radiusKm: distanceKm, fallbackNearest: true };
    })
    .sort((a, b) => (a.distanceKm - b.distanceKm) || compare(b, a));
  return rows.slice(0, Math.max(1, minCount));
}

function effectiveRadiusKm(parsed = null) {
  return Number(state.radiusOverrideKm || parsed?.radiusKm || els.radiusKm?.value || 5) || 5;
}

function formatKm(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "5 km";
  return n >= 100 ? `${Math.round(n).toLocaleString()} km` : `${Number(n.toFixed(n < 10 ? 1 : 0)).toLocaleString()} km`;
}

function parseQuery(input) {
  const filters = {};
  let text = ` ${input} `;
  text = text.replace(/(artist|era|category|type|free|open|city|country|region|near|radius):("[^"]+"|'[^']+'|\S+)/gi, (_, k, raw) => {
    (filters[k.toLowerCase()] ||= []).push(norm(String(raw).replace(/^["']|["']$/g, "")));
    return " ";
  });
  const n = norm(text);
  const words = n.split(" ").filter(Boolean);
  const expanded = words.flatMap(w => CITY_ALIAS[w] ? [w, ...CITY_ALIAS[w].split(" ")] : [w]);
  const weekdays = uniq(expanded.map(w => DAY.get(w)).filter(v => v !== undefined));
  const implied = uniq(expanded.map(w => CAT_ALIAS[w] || normCat(w)).filter(w => CAT[w]));
  const raw = String(input || "");
  const near = /\b(near me|nearby|around me|close to me|closest|close by|where i am)\b/i.test(raw) || (filters.near || []).some(truthy);
  const free = /\b(free|gratis|zero cost|no cost|no charge|free entry|free admission)\b/i.test(raw) || (filters.free || []).some(truthy);
  const budget = /\b(cheap|budget|pay what you wish|pay-what-you-wish|donation)\b/i.test(raw);
  const open = /\b(open|open now|open today|available)\b/i.test(raw) || (filters.open || []).some(truthy);
  const closed = /\b(closed|closure|renovation|renovating|temporarily closed)\b/i.test(raw) || (filters.open || []).some(falsy);
  const radiusKm = parseRadius((filters.radius || [])[0]) || parseInlineRadius(raw);
  const secondary = /\b(secondary|offbeat|underrated|hidden gem|hidden gems|local gem|local gems|neighborhood|neighbourhood|less famous|lesser known|lesser-known)\b/i.test(raw);
  const nearbyIntent = near || radiusKm !== null;
  const detectedGeo = detectGeo(input);
  const geoWords = new Set(detectedGeo.cities.flatMap(c => norm(c).split(" ")).concat(detectedGeo.countries.flatMap(c => norm(c).split(" ")), (detectedGeo.terms || []).flatMap(c => norm(c).split(" "))));
  const tokens = uniq(expanded.map(w => CAT_ALIAS[w] || w).filter(w => !STOP.has(w) && !DAY.has(w) && !CAT[w] && !geoWords.has(w) && w.length > 1 && !/^\d+$/.test(w)));
  const topN = parseTopN(raw);
  const artistGuideKey = detectArtistGuideKey(raw, filters);
  return { filters, tokens, weekdays, dayIndexes: weekdays, implied, near: nearbyIntent, wantsNearby: nearbyIntent, free, wantsFree: free, budget, open, closed, secondary, radiusKm, detectedGeo, text: n, topN, artistGuideKey };
}

function score(v, p, start, end, audience, geo, nearActive) {
  if (!geoMatch(v, geo)) return null;
  if (!implicitGeoMatch(v, p.detectedGeo)) return null;
  if (!chipMatch(v)) return null;
  if (els.imageOnly?.checked && !venueHeroImage(v, { fallback: false }).url) return null;
  if (els.liveOnly?.checked && !(v.tags || []).includes("live-osm")) return null;
  const discovery = isDiscoveryLayer(v);
  if (discovery) return null;
  const hasGeoIntent = Boolean(geo || nearActive || p.secondary || p.tokens.length || (p.detectedGeo?.cities || []).length || (p.detectedGeo?.countries || []).length);
  if ((p.secondary || els.secondaryOnly?.checked) && !isSecondaryVenue(v)) return null;
  const open = getOpen(v, start, end);
  const free = getFree(v, start, end, audience);
  const budget = getBudget(v, audience);
  const guide = artistGuideForParsed(p);
  const artistBoost = guide ? artistBoostForVenue(v, guide) : 0;
  const distKm = state.loc ? km(state.loc.lat, state.loc.lon, v.lat, v.lon) : null;
  const radiusKm = effectiveRadiusKm(p);
  if (nearActive && (!state.loc || distKm == null || distKm > radiusKm)) return null;
  if (els.freeOnly?.checked && !free.hasFree) return null;
  if (els.openOnly?.checked && !open.anyOpen && !open.unknown) return null;
  if (p.free && !free.hasFree && !(p.weekdays.length && freeRuleMatchesDays(v, p.weekdays, audience))) return null;
  if (p.budget && !(free.hasFree || budget.hasBudget)) return null;
  if (p.open && !open.anyOpen && !open.unknown) return null;
  if (p.closed && open.anyOpen && !open.closureWindow) return null;
  if (p.implied.length && !p.implied.some(c => (v.categories || []).includes(c))) return null;
  if (!fieldMatch(v, p.filters, free, open, budget)) return null;
  if (p.weekdays.length && p.free && !free.hasFree && !freeRuleMatchesDays(v, p.weekdays, audience)) return null;
  const rel = relevance(v, p.tokens, p.text);
  if (p.tokens.length && rel <= 0) return null;
  let sc = rel + (v.prominence || 0) * 0.45 + (v.confidence || 0.6) * 18 + ratingScoreBoost(v);
  sc += Math.min(38, prominenceRankValue(v) * 0.12);
  if (isWorldClass(v)) sc += 34;
  if (isUnesco(v)) sc += 42;
  sc += open.unknown ? -4 : (open.anyOpen ? 18 : -88);
  sc += free.hasFree ? 168 : 0;
  sc += budget.hasBudget ? 24 : 0;
  sc += activeEx(v, start, end).length * 8;
  sc += activeFreeEvents(v, start, end).length * 120;
  sc += artistBoost;
  if (guide && artistBoost > 0) sc += 80;
  if (p.weekdays.length && freeRuleMatchesDays(v, p.weekdays, audience)) sc += 36;
  if (open.closureWindow) sc -= 36;
  if (distKm !== null) sc += nearBoost(distKm);
  if (nearActive && distKm !== null) sc += Math.max(0, 50 - distKm * 2);
  if (p.secondary || els.secondaryOnly?.checked) sc += 36;
  if (discovery) sc += (p.secondary || els.secondaryOnly?.checked ? 24 : -58);
  return { score: sc, open, free, budget, distanceKm: distKm, radiusKm };
}

function geoMatch(v, geo) {
  if (!geo) return true;
  if (geo === "__nearby") return Boolean(state.loc);
  if (geo.startsWith("region:")) {
    const r = geo.slice(7);
    if (r === "west") return ["europe", "north-america", "anz", "west"].includes(v.region);
    return v.region === r;
  }
  return `${v.city}, ${v.country}` === geo;
}

function implicitGeoMatch(v, geo) {
  if (!geo) return true;
  if ((geo.cities || []).length) return geo.cities.includes(`${v.city}, ${v.country}`);
  if ((geo.countries || []).length) return geo.countries.includes(v.country);
  return true;
}

function chipMatch(v) {
  if (state.selectedCats.size < state.cats.length && !(v.categories || []).some(c => state.selectedCats.has(c))) return false;
  if (state.selectedEras.size < state.eras.length && !(v.eras || []).some(e => state.selectedEras.has(e))) return false;
  return true;
}

function fieldMatch(v, f, free, open, budget) {
  for (const x of f.artist || []) if (!norm([...masterNames(v), ...(v.exhibitions || []).flatMap(e => e.artists || []), ...(v.spotlightWorks || []).map(w => w.artist || ""), workBlob(v)].join(" ")).includes(x)) return false;
  for (const x of f.era || []) if (!norm((v.eras || []).join(" ")).includes(x)) return false;
  for (const x of [...(f.category || []), ...(f.type || [])]) {
    const y = normCat(x);
    if (!(v.categories || []).includes(y) && !norm((v.categories || []).map(catLabel).join(" ")).includes(x) && !v.blob.includes(x)) return false;
  }
  for (const x of f.city || []) if (!norm(v.city).includes(x)) return false;
  for (const x of f.country || []) if (!norm(v.country).includes(x)) return false;
  for (const x of f.region || []) if (!norm(`${v.region} ${REG[v.region] || ""}`).includes(x)) return false;
  for (const x of f.free || []) { if (truthy(x) && !free.hasFree) return false; if (falsy(x) && free.hasFree) return false; if (x === "budget" && !budget.hasBudget) return false; }
  for (const x of f.open || []) { if (truthy(x) && !open.anyOpen) return false; if (falsy(x) && open.anyOpen) return false; }
  return true;
}

function relevance(v, tokens, raw) {
  if (!tokens.length) return 12;
  let total = 0;
  let matched = 0;
  if (raw.length > 3 && v.blob.includes(raw)) total += 20;
  const fields = [[v.title, 46], [(v.aliases || []).join(" "), 42], [v.city, 34], [v.country, 22], [`${v.region} ${REG[v.region] || ""}`, 18], [(v.categories || []).join(" "), 22], [(v.categories || []).map(catLabel).join(" "), 22], [(v.eras || []).join(" "), 18], [masterNames(v).join(" "), 42], [(v.artists || []).join(" "), 30], [workBlob(v), 38], [(v.exhibitions || []).map(e => [e.title, ...(e.artists || [])].join(" ")).join(" "), 24], [(v.spotlightWorks || []).map(w => [w.title, w.artist, w.valueNote].join(" ")).join(" "), 32], [v.summary || "", 10], [v.blob || "", 8]];
  for (const t of tokens) {
    let best = 0;
    for (const [field, weight] of fields) {
      const h = norm(field);
      if (!h) continue;
      if (h.includes(t)) best = Math.max(best, weight);
      else if (prefix(h, t)) best = Math.max(best, weight * 0.72);
      else if (fuzzy(h, t)) best = Math.max(best, weight * 0.38);
    }
    if (best > 0) matched += 1;
    total += best;
  }
  if (matched && matched === tokens.length) total += 20;
  return total;
}

function compare(a, b) {
  const m = els.sortMode.value || "smart";
  const qa = Number(a.score || 0) + ratingScoreBoost(a.venue) * 0.25;
  const qb = Number(b.score || 0) + ratingScoreBoost(b.venue) * 0.25;
  if (m === "nearby") return (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity) || qb - qa;
  if (m === "free") return Number(b.free.hasFree) - Number(a.free.hasFree) || qb - qa;
  if (m === "open") return Number(b.open.anyOpen) - Number(a.open.anyOpen) || qb - qa;
  if (m === "prominence") return prominenceRankValue(b.venue) - prominenceRankValue(a.venue) || qb - qa;
  return qb - qa;
}

function getOpen(v, start, end) {
  const days = daysBetween(start, end);
  const hoursUnknown = Boolean(v.hoursUnknown);
  if (hoursUnknown) {
    const closureWindow = (v.closureWindows || []).find(w => overlap(parseDate(w.start), parseDate(w.end), start, end));
    return { anyOpen: !closureWindow, unknown: true, firstOpen: null, reasons: closureWindow ? [closureWindow.label || "Known closure window"] : ["Hours unverified. Check the official site."], closureWindow };
  }
  let any = false;
  let first = null;
  const reasons = [];
  for (const d of days) {
    const key = String(d.getDay());
    const dIso = iso(d);
    const hrs = (v.weeklyHours || {})[key] || [];
    const closedDate = (v.closedDates || []).includes(dIso);
    const closure = (v.closureWindows || []).find(w => inRange(d, parseDate(w.start), parseDate(w.end)) && w.scope !== "gallery");
    if (closedDate) reasons.push(`Closed on ${fmt(d)}`);
    if (closure) reasons.push(closure.label || "Known closure window");
    if (hrs.length && !closedDate && !closure) {
      any = true;
      if (!first) first = { date: dIso, hours: hrs };
    }
  }
  const closureWindow = (v.closureWindows || []).find(w => overlap(parseDate(w.start), parseDate(w.end), start, end));
  return { anyOpen: any, firstOpen: first, reasons: uniq(reasons), closureWindow };
}

function getFree(v, start, end, audienceValue) {
  const out = [];
  for (const ev of activeFreeEvents(v, start, end)) {
    const d = parseDate(ev.start);
    if (d && inRange(d, start, end)) out.push({ date: iso(d), start: ev.time || "09:00", end: "23:59", label: ev.title || "Free event", scope: ev.type || "event", source: ev.source || ev.url, confidence: 0.72, event: true });
  }
  for (const r of v.priceRules || []) {
    if (!freeRule(r) || !audience(r, audienceValue)) continue;
    for (const d of daysBetween(start, end)) {
      if (ruleDate(r, d) && openForRule(v, d, r)) {
        out.push({ date: iso(d), start: r.start || firstTime(v, d) || "09:00", end: r.end || lastTime(v, d) || "17:00", label: r.label || "Free access", scope: r.scope || "admission", source: r.source, confidence: r.confidence || v.confidence || 0.68 });
      }
    }
  }
  return { hasFree: out.length > 0, occurrences: dedupe(out).slice(0, 18) };
}

function getBudget(v, audienceValue) {
  const rules = (v.priceRules || []).filter(r => r.type === "payWhatYouWish" && audience(r, audienceValue));
  return { hasBudget: rules.length > 0, rules };
}

function freeRule(r) { return ["always", "daily", "weekly", "monthly", "date", "dateList", "range"].includes(r.type); }
function audience(r, a) {
  const aud = r.audiences || r.audience || ["all"];
  return aud.includes("all") || aud.includes(a) || (a === "students" && aud.some(x => String(x).includes("student"))) || (a === "children" && aud.some(x => String(x).includes("under") || String(x).includes("child")));
}
function ruleDate(r, d) {
  const dIso = iso(d);
  const mon = d.getMonth() + 1;
  if ((r.excludedMonths || []).includes(mon) || (r.excludedDates || []).includes(dIso)) return false;
  if (r.type === "always" || r.type === "daily") return true;
  if (r.type === "weekly") return ruleDays(r).includes(d.getDay());
  if (r.type === "date") return r.date === dIso;
  if (r.type === "dateList") return (r.dates || []).includes(dIso);
  if (r.type === "range") return inRange(d, parseDate(r.startDate), parseDate(r.endDate));
  if (r.type === "seasonalWeekly") return inRange(d, parseDate(r.startDate), parseDate(r.endDate)) && ruleDays(r).includes(d.getDay());
  if (r.type === "monthly") return ruleDays(r).includes(d.getDay()) && ordinal(d, r.ordinal);
  return false;
}
function ruleDays(r) { return (Array.isArray(r.dayOfWeek) ? r.dayOfWeek : [r.dayOfWeek]).filter(x => x !== undefined && x !== null).map(Number); }
function openForRule(v, d, r) {
  const dIso = iso(d);
  if ((v.closedDates || []).includes(dIso)) return false;
  if ((v.closureWindows || []).some(w => inRange(d, parseDate(w.start), parseDate(w.end)) && w.scope !== "gallery")) return false;
  const hours = ((v.weeklyHours || {})[String(d.getDay())] || []);
  return hours.length > 0 || r.type === "dateList" || r.type === "date";
}
function freeRuleMatchesDays(v, days, audienceValue) {
  return (v.priceRules || []).some(r => freeRule(r) && audience(r, audienceValue) && (r.type === "always" || r.type === "daily" || (ruleDays(r).length && ruleDays(r).some(d => days.includes(d)))));
}
function ordinal(d, o) {
  if (o === "first") return d.getDate() <= 7;
  if (o === "second") return d.getDate() > 7 && d.getDate() <= 14;
  if (o === "third") return d.getDate() > 14 && d.getDate() <= 21;
  if (o === "fourth") return d.getDate() > 21 && d.getDate() <= 28;
  if (o === "last") return addDays(d, 7).getMonth() !== d.getMonth();
  return true;
}


function renderCuratorBrief(parsed, start, end, audienceValue) {
  if (!els.curatorOutput || state.curatorLocked) return;
  const prompt = (els.curatorPrompt?.value || els.query?.value || "").trim();
  const plan = buildCuratorPlan(prompt, { parsed, start, end, audience: audienceValue, preferCurrent: true });
  renderCuratorPlan(plan, "Smart read", true);
}

function askCurator() {
  state.curatorLocked = true;
  const prompt = (els.curatorPrompt?.value || els.query?.value || "What should I do here, free first?").trim();
  const plan = buildCuratorPlan(prompt, { preferCurrent: false });
  renderCuratorPlan(plan, "Curator answer", false);
  maybeRemoteCurator(prompt, plan);
}

function renderCuratorPlan(plan, label = "Curator", passive = false) {
  if (!els.curatorOutput) return;
  const picks = plan.picks || [];
  if (!picks.length) {
    els.curatorOutput.innerHTML = `<article class="ai-brief"><span>${esc(label)}</span><strong>No confident route yet.</strong><p>Use location, widen the radius, or search a city. The curator needs a ranked result set to make a useful call.</p></article>`;
    return;
  }
  const lead = picks[0];
  const freeCount = picks.filter(r => r.free?.hasFree).length;
  const distText = state.loc && lead.distanceKm != null ? `${dist(lead.distanceKm)} from you` : `${lead.venue.city}, ${lead.venue.country}`;
  const promptText = plan.prompt ? `Prompt: ${plan.prompt}` : "Live read of your current result set";
  const verdict = curatorVerdict(plan, lead, freeCount);
  els.curatorOutput.innerHTML = `<article class="ai-brief"><span class="ai-eyebrow">${esc(label)}</span><div class="ai-brief-body"><strong>${esc(verdict.title)}</strong><p>${esc(verdict.detail)}</p></div><small>${esc(promptText)}</small></article>
    <div class="ai-route">${picks.map((r, i) => curatorPickCard(r, i, plan)).join("")}</div>
    <div class="ai-mini" aria-label="Curator route facts"><span><b>Free</b><em>${esc(freeCount)} match${freeCount === 1 ? "" : "es"}</em></span><span><b>Distance</b><em>${esc(distText)}</em></span><span><b>Mode</b><em>${esc(plan.intent.label)}</em></span></div>`;
  if (!passive) document.getElementById("curatorPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildCuratorPlan(prompt = "", opts = {}) {
  const start = opts.start || pickStart();
  const end = opts.end || pickEnd();
  const audience = opts.audience || els.audience?.value || "all";
  const parsed = opts.parsed || parseQuery(prompt || els.query?.value || "");
  const intent = curatorIntent(prompt || els.query?.value || "", parsed);
  const candidates = curatorCandidates(prompt, parsed, start, end, audience, opts.preferCurrent).map(r => ({ ...r, curatorScore: curatorScore(r, intent) })).sort((a, b) => b.curatorScore - a.curatorScore);
  const picks = chooseCuratorPicks(candidates, intent);
  return { prompt, intent, start, end, audience, candidates, picks };
}

function curatorIntent(prompt, parsed) {
  const raw = String(prompt || "");
  const full = norm(`${raw} ${els.query?.value || ""}`);
  const guide = artistGuideForParsed(parsed) || artistGuideForText(raw);
  const wantsFree = parsed?.wantsFree || /\b(free|cheap|budget|student|children|kids|no cost|gratis)\b/i.test(raw);
  const hidden = parsed?.secondary || /\b(local|hidden|secondary|underrated|quiet|small|neighborhood|neighbourhood|offbeat)\b/i.test(raw);
  const family = /\b(kids|children|family|teen|rainy day with kids)\b/i.test(raw);
  const indoor = /\b(rain|rainy|indoor|inside|cold|heat|hot)\b/i.test(raw);
  const outdoor = /\b(outdoor|outside|walk|park|garden|view|viewpoint|open air)\b/i.test(raw);
  const master = Boolean(guide) || /\b(master|masters|picasso|monet|klee|matisse|vangogh|van gogh|rembrandt|hokusai|warhol|giacometti|cezanne|cézanne)\b/i.test(raw);
  const fast = /\b(1 hour|one hour|quick|short|nearby|near me|close|walkable|here)\b/i.test(raw);
  const weights = { wantsFree, hidden, family, indoor, outdoor, master, fast, guide };
  const label = guide ? `${guide.name} trail` : wantsFree ? "Free-first" : hidden ? "Local-gem" : family ? "Family" : indoor ? "Rainproof" : outdoor ? "Open-air" : "Balanced";
  weights.label = label;
  weights.raw = full;
  return weights;
}

function artistGuideForText(raw) {
  const n = norm(raw || "");
  if (!n) return null;
  return (state.artistGuides || []).find(g => {
    const names = [g.name, ...(g.aliases || [])].map(norm).filter(Boolean);
    return names.some(name => phraseHit(` ${n} `, name) || n.includes(name));
  }) || null;
}

function curatorCandidates(prompt, parsed, start, end, audience, preferCurrent) {
  const current = (state.results || []).filter(r => !isDiscoveryLayer(r.venue));
  if (preferCurrent && current.length) return current.slice(0, 120);
  const geo = els.city?.value || (state.loc && (parsed?.near || /\b(here|near me|nearby|around me|walkable)\b/i.test(prompt || "")) ? "__nearby" : "");
  const nearActive = Boolean(parsed?.near || geo === "__nearby" || els.nearOnly?.checked);
  let rows = allVenues().map(v => {
    const s = score(v, parsed, start, end, audience, geo, nearActive);
    return s ? { venue: v, ...s } : null;
  }).filter(Boolean).sort(compare);
  if (!rows.length && current.length) rows = current;
  if (!rows.length && state.results.length) rows = state.results;
  return rows.slice(0, 160);
}

function curatorScore(r, intent) {
  const v = r.venue;
  let s = Number(r.score || 0);
  if (r.free?.hasFree) s += intent.wantsFree ? 160 : 80;
  if (r.budget?.hasBudget) s += intent.wantsFree ? 42 : 18;
  if (r.open?.anyOpen || r.open?.unknown) s += 20;
  if (r.open?.closureWindow) s -= 80;
  if (r.distanceKm != null) s += intent.fast ? Math.max(0, 120 - r.distanceKm * 18) : Math.max(0, 48 - r.distanceKm * 4);
  const cats = new Set(v.categories || []);
  if (intent.hidden && isSecondaryVenue(v)) s += 90;
  if (intent.family && ["family", "science", "natural-history", "zoo", "theme-park", "park"].some(c => cats.has(c))) s += 96;
  if (intent.indoor && ["museum", "gallery", "library", "science", "natural-history"].some(c => cats.has(c))) s += 62;
  if (intent.outdoor && ["park", "garden", "viewpoint", "public-space", "public-art", "memorial"].some(c => cats.has(c))) s += 76;
  if (intent.master && masterNames(v).length) s += 42 + Math.min(56, masterNames(v).length * 5);
  if (intent.guide) s += artistBoostForVenue(v, intent.guide) * 1.8;
  if ((v.masterWorks || []).some(g => (g.works || []).length)) s += 34;
  if (activeEx(v, pickStart(), pickEnd()).length) s += 22;
  return s;
}

function chooseCuratorPicks(rows, intent) {
  const out = [];
  const seen = new Set();
  const catSeen = new Set();
  for (const r of rows) {
    const key = r.venue.id;
    if (seen.has(key)) continue;
    const primaryCat = (r.venue.categories || ["culture"])[0];
    const sameCityOk = !out.length || out.some(x => x.venue.city === r.venue.city) || state.loc;
    const diverse = out.length < 2 || !catSeen.has(primaryCat) || intent.guide || intent.wantsFree;
    if (!sameCityOk && out.length) continue;
    if (!diverse && rows.length > 5) continue;
    out.push(r);
    seen.add(key);
    catSeen.add(primaryCat);
    if (out.length === 3) break;
  }
  if (out.length < 3) {
    for (const r of rows) {
      if (!seen.has(r.venue.id)) { out.push(r); seen.add(r.venue.id); }
      if (out.length === 3) break;
    }
  }
  return out;
}

function aiNoteFor(v) {
  const rows = state.aiCuration?.routes || [];
  return rows.find(x => x.id === v.id || norm(x.title || "") === norm(v.title));
}

function curatorVerdict(plan, lead, freeCount) {
  const v = lead.venue;
  const feature = starFeature(v, activeEx(v, plan.start, plan.end), lead);
  const free = freeCount ? `${freeCount} of ${plan.picks.length} picks match a free or free-like window.` : "No strong free window in the top route, so the curator favors value, proximity, and quality.";
  const note = aiNoteFor(v);
  const title = `${feature.label}: ${feature.title}`;
  const base = note?.summary || `${v.title} is the anchor.`;
  const detail = `${base} ${free} The route balances ${plan.intent.label.toLowerCase()}, distance, master density, current shows, and closure risk.`;
  return { title, detail };
}

function curatorPickCard(r, i, plan) {
  const v = r.venue;
  const feature = starFeature(v, activeEx(v, plan.start, plan.end), r);
  const reasons = curatorReasons(r, plan.intent, feature).slice(0, 3);
  const slot = curatorSlot(r, i);
  const time = curatorTime(r);
  const names = displayNames(v).slice(0, 3).join(" · ");
  return `<article class="ai-pick" style="--accent:${primary(v)}"><header class="ai-pick-head"><div class="ai-rank">${i + 1}</div><div><span class="ai-slot">${esc(slot)}</span>${time ? `<span class="ai-time">${esc(time)}</span>` : ""}<strong>${esc(v.title)}</strong></div></header><p class="ai-feature"><span>${esc(feature.label)}</span>${esc(feature.title)}</p>${names ? `<small class="ai-names">${esc(names)}</small>` : ""}<ul>${reasons.map(x => `<li>${esc(x)}</li>`).join("")}</ul><div class="ai-pick-actions"><button data-detail="${esc(v.id)}">Details</button><button data-focus="${esc(v.id)}">Map</button><button data-ics="${esc(v.id)}">ICS</button><a class="transit-link" href="${esc(transitUrl(v))}" target="_blank" rel="noopener">Transit</a>${v.officialSite && validUrl(v.officialSite) ? `<a href="${esc(v.officialSite)}" target="_blank" rel="noopener">Official</a>` : ""}</div></article>`;
}

function curatorSlot(r, i) { return i === 0 ? "Anchor" : `Stop ${i + 1}`; }
function curatorTime(r) {
  if (r.free?.hasFree && r.free.occurrences?.[0]) return formatOcc(r.free.occurrences[0]);
  if (r.open?.firstOpen?.hours?.[0]) return `${r.open.firstOpen.hours[0][0]} to ${r.open.firstOpen.hours[0][1]}`;
  return "";
}

function curatorReasons(r, intent, feature) {
  const v = r.venue;
  const out = [];
  const note = aiNoteFor(v);
  if (note?.reasons?.length) out.push(note.reasons[0]);
  if (r.free?.hasFree) out.push("Free during your selected stay.");
  if (r.distanceKm != null) out.push(`${dist(r.distanceKm)} from your location.`);
  if (intent.guide && artistBoostForVenue(v, intent.guide) > 0) out.push(`${intent.guide.name} signal in this venue.`);
  if (feature.label === "Hero exhibition") out.push("Current exhibition gives it urgency.");
  if ((v.masterWorks || []).some(g => (g.works || []).length)) out.push("Has artwork previews in the master index.");
  if (isSecondaryVenue(v)) out.push("Secondary or local-gem signal.");
  if (r.open?.closureWindow) out.push("Closure risk flagged, verify before travel.");
  if (!out.length) out.push("Strong match against the current search and filters.");
  return out;
}

async function maybeRemoteCurator(prompt, plan) {
  const endpoint = window.OPENARTLAS_AI_ENDPOINT;
  if (!endpoint || !els.curatorOutput) return;
  try {
    const payload = {
      prompt,
      location: state.loc ? { lat: state.loc.lat, lon: state.loc.lon } : null,
      dates: { start: iso(plan.start), end: iso(plan.end) },
      picks: plan.picks.map(r => ({ title: r.venue.title, city: r.venue.city, country: r.venue.country, free: r.free?.hasFree, distanceKm: r.distanceKm, masters: displayNames(r.venue).slice(0, 6), feature: starFeature(r.venue, activeEx(r.venue, plan.start, plan.end), r) }))
    };
    const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!res.ok) return;
    const json = await res.json();
    if (!json || !json.summary) return;
    const existing = els.curatorOutput.innerHTML;
    els.curatorOutput.innerHTML = `<article class="ai-brief remote"><span>AI narrative</span><strong>${esc(json.title || "Curator read")}</strong><p>${esc(json.summary)}</p></article>${existing}`;
  } catch (_) {}
}

function renderStats() {
  const freeCount = state.results.filter(r => r.free.hasFree).length;
  const radius = effectiveRadiusKm(parseQuery(els.query?.value || ""));
  const nearby = state.loc ? state.results.filter(r => r.distanceKm != null && r.distanceKm <= radius).length : 0;
  const cities = uniq(state.results.map(r => `${r.venue.city}, ${r.venue.country}`));
  els.resultCount.textContent = state.results.length.toLocaleString();
  els.freeCount.textContent = freeCount.toLocaleString();
  if (els.closedCount) els.closedCount.textContent = state.results.filter(r => !r.open.anyOpen || r.open.closureWindow).length.toLocaleString();
  els.nearbyCount.textContent = nearby.toLocaleString();
  els.cityCount.textContent = cities.length.toLocaleString();
}

function renderTop(audienceValue) {
  const today = parseDate(iso(new Date()));
  const top = state.results.filter(r => {
    const f = getFree(r.venue, today, today, audienceValue);
    const o = getOpen(r.venue, today, today);
    return !isDiscoveryLayer(r.venue) && f.hasFree && o.anyOpen;
  }).slice(0, 10);
  const rows = top.length ? top : state.results.filter(r => !isDiscoveryLayer(r.venue) && r.free.hasFree && r.open.anyOpen).slice(0, 10);
  if (!rows.length) {
    els.topSpots.innerHTML = `<div class="empty-state">No free top spots match this selection. Widen radius, city, visitor type, or date range.</div>`;
    return;
  }
  els.topSpots.innerHTML = rows.map((r, i) => {
    const v = r.venue;
    const f = getFree(v, today, today, audienceValue);
    const first = (f.hasFree ? f : r.free).occurrences[0];
    const feature = starFeature(v, activeEx(v, today, today), r);
    const hero = venueHeroImage(v);
    const media = hero.url ? `<img src="${esc(hero.url)}" alt="${esc(hero.alt || v.title)}" loading="lazy" onerror="this.closest('.top-media').classList.add('image-missing');this.remove();">` : `<span>${esc(initials(v.title))}</span>`;
    return `<article class="top-card" data-id="${esc(v.id)}" style="--accent:${primary(v)}"><figure class="top-media ${hero.url ? "" : "image-missing"}" data-image-id="${esc(v.id)}">${media}</figure><div><div class="rank">#${i + 1} free first</div><h3>${esc(v.title)}</h3><p>${esc(v.city)}, ${esc(v.country)}${r.distanceKm != null ? `, ${esc(dist(r.distanceKm))} away` : ""}</p><div class="top-star">${esc(feature.label)}</div><p><strong>${esc(feature.title)}</strong></p><p>${esc(first ? formatOcc(first) : "Free rule found")}</p><div class="card-actions"><button class="small-button" data-detail="${esc(v.id)}">Details</button><button class="small-button" data-ics="${esc(v.id)}">Save</button><a class="small-button transit-link" href="${esc(transitUrl(v))}" target="_blank" rel="noopener">Transit</a></div></div></article>`;
  }).join("");
  enrichVisibleImages();
}

function renderResults(start, end, audienceValue) {
  if (!state.results.length) {
    const nearMessage = (els.city.value === "__nearby" || els.nearOnly.checked || parseQuery(els.query.value).near) && !state.loc ? " Tap Use my location for nearby results." : "";
    els.results.innerHTML = `<div class="empty-state">No match after widening the current scan. Remove strict filters, clear free-only mode, or search by city. ${nearMessage}</div>`;
    return;
  }
  const rows = state.results.slice(0, state.visibleLimit).map(r => card(r, start, end, audienceValue)).join("");
  const extra = state.results.length > state.visibleLimit ? `<div class="empty-state compact">Showing top ${state.visibleLimit.toLocaleString()} of ${state.results.length.toLocaleString()} matches. Narrow the query for a shorter list.</div>` : "";
  els.results.innerHTML = rows + extra;
  enrichVisibleImages();
}

function starFeature(v, active, r) {
  const exhibit = (active || [])[0];
  if (exhibit) {
    const artists = exhibit.artists && exhibit.artists.length ? `, ${exhibit.artists.slice(0, 3).join(", ")}` : "";
    const price = exhibit.priceNote ? ` ${exhibit.priceNote}` : "";
    return { label: "Hero exhibition", title: exhibit.title || "Current exhibition", detail: `${dateRange(exhibit.start, exhibit.end)}${artists}.${price}`.trim() };
  }
  const event = activeFreeEvents(v, pickStart(), pickEnd())[0];
  if (event) return { label: "Free event", title: event.title || "Free programme", detail: `${dateRange(event.start, event.end || event.start)}. ${event.priceText || "Free admission"}. ${event.note || "Verify capacity."}` };
  const group = (v.masterWorks || []).find(g => (g.works || []).length);
  const work = group && group.works[0];
  if (work) {
    const maker = work.artist || group.master || "Collection";
    const when = work.date ? `, ${work.date}` : "";
    return { label: "Work to see", title: work.title || `${maker} highlight`, detail: `${maker}${when}. ${work.valueNote || work.rightsNote || work.rights || "Verify current display before visiting."}` };
  }
  if (r.free?.hasFree && r.free.occurrences?.[0]) {
    return { label: "Free window", title: formatOcc(r.free.occurrences[0], true), detail: "Promoted because it matches your stay and visitor type." };
  }
  if (r.budget?.hasBudget) {
    return { label: "Budget angle", title: r.budget.rules[0]?.label || "Reduced access", detail: "Check official ticketing before planning the visit." };
  }
  return { label: "Why go", title: primaryFacetLabel(v), detail: v.summary || "Cultural venue in the openARTlas atlas." };
}

function moreExhibits(active) {
  const more = (active || []).slice(1, 4);
  if (!more.length) return "";
  return `<details class="mini-exhibits"><summary>${more.length} more current show${more.length > 1 ? "s" : ""}</summary><div>${more.map(e => `<p><strong>${esc(e.title)}</strong><br>${esc(dateRange(e.start, e.end))}${e.artists && e.artists.length ? " | " + esc(e.artists.slice(0, 3).join(", ")) : ""}</p>`).join("")}</div></details>`;
}

function relevanceText(v) {
  const saved = String(v.teaser || "").replace(/\s+/g, " ").trim();
  if (saved) return saved;
  const summary = String(v.summary || "").replace(/\s+/g, " ").trim();
  if (summary && !/^find\b/i.test(summary)) return enhanceTeaser(summary, v);
  const kind = primaryFacetLabel(v).toLowerCase();
  const city = [v.city, v.country].filter(Boolean).join(", ");
  const names = displayNames(v).slice(0, 3);
  const cluster = clusterTags(v).slice(0, 3).join(", ");
  const people = names.length ? ` Strong name signals: ${names.join(", ")}.` : "";
  const era = cluster ? ` Cultural cluster: ${cluster}.` : "";
  return `${v.title} is a named ${kind} venue in ${city}.${people}${era} Open the detail card for hours, fares, free access, works, sources, and transit.`;
}
function enhanceTeaser(summary, v) {
  const text = summary.length >= 136 ? summary : `${summary} ${detailCue(v)}`;
  return text.replace(/\s+/g, " ").trim();
}
function detailCue(v) {
  const names = displayNames(v).slice(0, 2);
  const works = topWorks(v).slice(0, 2).map(w => w.title).filter(Boolean);
  const bits = [];
  if (names.length) bits.push(`Key names include ${names.join(" and ")}.`);
  if (works.length) bits.push(`Look for ${works.join(" and ")}.`);
  const cluster = clusterTags(v).slice(0, 2).join(" and ");
  if (cluster) bits.push(`Fits the ${cluster} trail.`);
  return bits.join(" ") || "Open the detail card for the practical visit layer.";
}
function clusterTags(v) {
  const eras = (v.eras || []).map(e => title(e)).filter(Boolean);
  const cats = (v.categories || []).map(c => catLabel(c)).filter(Boolean);
  const works = topWorks(v).map(w => w.date || "").join(" ");
  const time = [];
  if (/\b1[45][0-9]{2}|renaissance/i.test(`${eras.join(" ")} ${works}`)) time.push("Renaissance");
  if (/\b16[0-9]{2}|baroque/i.test(`${eras.join(" ")} ${works}`)) time.push("Baroque");
  if (/\b18[0-9]{2}|impression/i.test(`${eras.join(" ")} ${works}`)) time.push("19th century");
  if (/\b19[0-9]{2}|modern/i.test(`${eras.join(" ")} ${works}`)) time.push("Modern");
  if (/\b20[0-9]{2}|contemporary/i.test(`${eras.join(" ")} ${works}`)) time.push("Contemporary");
  if (isUnesco(v)) time.unshift("UNESCO World Heritage");
  if (isWorldClass(v)) time.unshift("World-class");
  return uniq([...eras, ...time, ...cats]).filter(x => !/museum/i.test(x)).slice(0, 8);
}
function tagListMarkup(list, cls = "person-tags") {
  const rows = uniq((list || []).filter(Boolean)).slice(0, 6);
  if (!rows.length) return "";
  return `<div class="${cls}">${rows.map(x => `<span>${esc(x)}</span>`).join("")}</div>`;
}
function peopleTags(v) { return displayNames(v).slice(0, 5); }
function styleTags(v) { return clusterTags(v).slice(0, 5); }
function statusBadges(r, v) {
  const out = [];
  if (r.free?.hasFree) out.push(`<span class="badge signal signal-free" title="Free during selected stay"><b>${signalIcon("free")}</b>${esc(shortFreeText(r))}</span>`);
  else if (r.budget?.hasBudget) out.push(`<span class="badge signal signal-budget" title="Budget access"><b>${signalIcon("budget")}</b>${esc(r.budget.rules[0]?.label || "Budget")}</span>`);
  if (isUnesco(v)) out.push(`<span class="badge signal signal-unesco" title="UNESCO World Heritage"><b>${signalIcon("unesco")}</b>UNESCO</span>`);
  else if (isWorldClass(v)) out.push(`<span class="badge signal signal-popular" title="World-class or highly prominent"><b>${signalIcon("popular")}</b>Popular</span>`);
  if (!r.open?.unknown) out.push(`<span class="badge signal ${r.open?.anyOpen ? "signal-open" : "signal-closed"}" title="Opening fit"><b>${signalIcon(r.open?.anyOpen ? "open" : "closed")}</b>${r.open?.anyOpen ? "Open in stay" : "Closed in stay"}</span>`);
  if (r.distanceKm != null) out.push(`<span class="badge signal ${r.distanceKm <= 1.2 ? "signal-close" : "signal-distance"}" title="Distance from you"><b>${signalIcon(r.distanceKm <= 1.2 ? "close" : "distance")}</b>${r.distanceKm <= 1.2 ? `Very close · ${dist(r.distanceKm)}` : `${dist(r.distanceKm)} away`}</span>`);
  const pub = publicRatingFor(v);
  if (pub) out.push(`<span class="badge signal signal-rating" title="openARTlas score"><b>${signalIcon("rating")}</b>${Number(pub.rating).toFixed(1)}</span>`);
  else out.push(`<span class="badge signal signal-rate" data-detail="${esc(v.id)}" title="Rate this venue"><b>${signalIcon("rating")}</b>Rate</span>`);
  return out.join("");
}
function shortFreeText(r) {
  const x = r.free?.occurrences?.[0];
  if (!x) return "Free";
  const txt = formatOcc(x);
  return txt.length > 34 ? "Free window" : `Free ${txt}`;
}
function signalIcon(key) {
  const icons = { free: "◎", budget: "◌", open: "◐", closed: "×", close: "⌖", distance: "↗", rating: "★", popular: "◆", unesco: "✦" };
  return icons[key] || "•";
}
function ratingScoreBoost(v) {
  const pub = publicRatingFor(v);
  if (!pub || !Number.isFinite(Number(pub.rating))) return isWorldClass(v) ? 46 : 0;
  const rating = Math.max(0, Math.min(5, Number(pub.rating)));
  const count = Math.max(0, Number(pub.count || 0));
  return rating * 24 + Math.min(32, Math.log10(count + 1) * 12);
}
function prominenceRankValue(v) {
  return Number(v.prominence || 0) + ratingScoreBoost(v) * .65 + Number(v.confidence || 0) * 12;
}
function hoursLine(v, r, start, end) {
  if (v.rawOpeningHours) return `OSM hours: ${v.rawOpeningHours}`;
  if (v.hoursUnknown || !Object.keys(v.weeklyHours || {}).length) return "Official hours required";
  if (r.open?.firstOpen) {
    const d = parseDate(r.open.firstOpen.date);
    return `${DAYS[d.getDay()]} ${r.open.firstOpen.hours.map(x => x.join("-")) .join(", ")}`;
  }
  return r.open?.anyOpen ? "Open during stay" : "No open slot in selected stay";
}
function priceLine(v, r) {
  if (r.free?.hasFree) return formatOcc(r.free.occurrences[0], true);
  if (r.budget?.hasBudget) return r.budget.rules[0]?.label || "Budget access";
  if (v.priceText) return v.priceText;
  const paid = (v.priceRules || []).find(x => x.type === "paid" || x.label || x.price || x.amount);
  if (paid) return paid.label || paid.price || String(paid.amount);
  return "Official ticket page required";
}
function topArtworkCards(v) {
  const cards = [];
  const seen = new Set();
  const push = (w, master = "") => {
    const title = String(w?.title || "").trim();
    if (!title || /primary route signal|collection route|works by|collection work$/i.test(title)) return;
    const key = norm(`${title} ${w?.artist || master}`);
    if (!key || seen.has(key)) return;
    seen.add(key);
    cards.push({ ...w, master: master || w.artist || "" });
  };
  for (const g of v.masterWorks || []) for (const w of g.works || []) push(w, g.master);
  for (const w of v.spotlightWorks || []) push(w, w.artist || "");
  return cards.slice(0, 3);
}
function sourceDetails(sources) {
  const rows = uniq((sources || []).filter(validUrl).filter(isUsefulSource)).slice(0, 8);
  if (!rows.length) return "";
  return `<details class="source-details"><summary>Sources</summary><ol>${rows.map(s => `<li><a href="${esc(s)}" target="_blank" rel="noopener">${esc(shortSource(s))}</a></li>`).join("")}</ol></details>`;
}
function shortSource(url) {
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, "")}${u.pathname && u.pathname !== "/" ? u.pathname.split("/").filter(Boolean).slice(0, 2).join("/").replace(/^/, "/") : ""}`;
  } catch (_) { return url; }
}
function card(r, start, end) {
  const v = r.venue;
  const hero = venueHeroImage(v, { fallback: false });
  const img = hero.url;
  const active = activeEx(v, start, end).slice(0, 3);
  const feature = starFeature(v, active, r);
  const media = mediaMarkup(v, hero);
  const credit = img && hero.credit ? `<figcaption>${esc(hero.credit)}</figcaption>` : "";
  const catName = primaryFacetLabel(v);
  const people = tagListMarkup(peopleTags(v).slice(0, 4), "person-tags");
  const clusters = tagListMarkup(styleTags(v).slice(0, 4), "cluster-tags");
  const signals = statusBadges(r, v);
  const actions = `<div class="card-actions"><button data-detail="${esc(v.id)}">Details</button><button class="ics" data-ics="${esc(v.id)}">Save</button><button data-focus="${esc(v.id)}">Map</button><a class="transit-link" href="${esc(transitUrl(v))}" target="_blank" rel="noopener">Transit</a></div>`;
  return `<article class="venue-card ${r.free.hasFree ? "free-card" : ""} ${(!r.open.anyOpen && !r.open.unknown) ? "closed" : ""}" data-id="${esc(v.id)}" style="--accent:${primary(v)}">
    <figure class="card-media ${img ? "" : "image-missing"}" data-image-id="${esc(v.id)}" data-has-exact-image="${img ? "1" : "0"}">${media}${credit}</figure>
    <div class="card-body">
      <div class="kicker-line"><span class="category-pill" title="Venue category">${categoryIcon((v.categories || [])[0] || "art")}${esc(catName)}</span><span>${countryFlag(v.country) ? `<em class="country-flag">${esc(countryFlag(v.country))}</em>` : ""}${esc(v.city)}, ${esc(v.country)}${r.distanceKm != null ? " / " + esc(dist(r.distanceKm)) : ""}</span></div>
      <h3>${esc(v.title)}</h3>
      <p class="relevance-copy">${esc(relevanceText(v))}</p>
      <section class="star-slot"><span>${esc(feature.label)}</span><strong>${esc(feature.title)}</strong><p>${esc(feature.detail)}</p></section>
      ${people}${clusters}
      <div class="badges signal-strip">${signals}</div>
      ${actions}
    </div>
  </article>`;
}

function venueHeroImage(v, opts = {}) {
  const candidates = venueImageCandidates(v, { ...opts, fallback: false });
  if (candidates.length) return candidates[0];
  return { url: "", alt: v?.title || "", source: "", credit: "" };
}
function normalizeImageObject(image, titleText = "") {
  if (!image) return { url: "", alt: titleText, source: "", credit: "" };
  if (typeof image === "string") return { url: image, alt: titleText, source: image, credit: "Open image candidate" };
  return {
    url: image.url || image.thumburl || image.thumbnail || "",
    alt: image.alt || titleText,
    source: image.sourceUrl || image.descriptionurl || image.url || "",
    credit: `${image.credit || "Open venue image"}${image.license ? " | " + image.license : ""}`
  };
}
function commonsFileUrl(file, width = 900) {
  const name = String(file || "").replace(/^File:/i, "").trim();
  return name ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=${width}` : "";
}
function facetKeyForImage(v) {
  const key = facetKeyForVenue(v);
  if (key === "green") return "green";
  if (key === "sacred") return "sacred";
  return COMMONS_CATEGORY_BANK[key] ? key : ((v.categories || []).includes("museum") ? "museum" : "public");
}
function imageSourceForCommonsFile(file) {
  return `https://commons.wikimedia.org/wiki/File:${String(file || "").replace(/ /g, "_")}`;
}
function categoryFallbackImage(v) {
  const key = facetKeyForImage(v);
  const files = COMMONS_CATEGORY_BANK[key] || COMMONS_CATEGORY_BANK.public || [];
  if (!files.length) return { url: "", alt: v?.title || "", source: "", credit: "" };
  const file = files[Math.abs(hashCode(`${v?.id || v?.title || "openartlas"}-${key}`)) % files.length];
  return { url: commonsFileUrl(file), alt: `${primaryFacetLabel(v)} reference image`, source: imageSourceForCommonsFile(file), credit: `Wikimedia Commons | ${primaryFacetLabel(v)} reference`, representative: true };
}
function pushImageCandidate(list, row) {
  if (!row?.url || list.some(x => x.url === row.url)) return;
  list.push(row);
}
function venueImageCandidates(v, opts = {}) {
  const fallback = opts.fallback !== false;
  const out = [];
  const own = normalizeImageObject(v?.image, v?.title);
  pushImageCandidate(out, own);
  const cached = v?.id ? imageCacheGet(v.id) : null;
  if (cached?.url) pushImageCandidate(out, { ...cached, alt: cached.alt || v.title, source: cached.source || cached.sourceUrl || cached.url, credit: cached.credit || "Wikimedia Commons image candidate" });
  for (const g of v?.masterWorks || []) {
    for (const w of g.works || []) {
      const url = w?.imageUrl || w?.thumbnail || w?.image?.url || "";
      if (url) pushImageCandidate(out, { url, alt: w.title || v.title, source: w.imageSource || w.source || url, credit: `${w.artist || g.master || "Artwork"}${w.title ? " | " + w.title : ""}${w.imageLicense ? " | " + w.imageLicense : ""}` });
    }
  }
  for (const w of v?.spotlightWorks || []) {
    const url = w?.imageUrl || w?.thumbnail || w?.image?.url || "";
    if (url) pushImageCandidate(out, { url, alt: w.title || v.title, source: w.imageSource || w.source || url, credit: `${w.artist || "Artwork"}${w.title ? " | " + w.title : ""}` });
  }
  return out.slice(0, 5);
}
function mediaMarkup(v, hero) {
  const candidates = venueImageCandidates(v);
  const main = hero?.url ? hero : candidates[0];
  if (!main?.url) return `<div class="fallback-art exact-fallback" aria-hidden="true"><img src="./public/assets/favicon.png" alt=""><strong>${esc(initials(v.title))}</strong><em>${esc(primaryFacetLabel(v))}</em></div>`;
  const thumbs = candidates.filter(x => x.url !== main.url).slice(0, 2);
  const heroImg = `<img class="main-photo" src="${esc(main.url)}" alt="${esc(main.alt || v.title)}" loading="lazy" onerror="this.remove();this.closest('figure').classList.add('image-missing')">`;
  const thumbHtml = thumbs.length ? `<div class="photo-thumbs">${thumbs.map(t => `<img src="${esc(t.url)}" alt="${esc(t.alt || v.title)}" loading="lazy" onerror="this.remove()">`).join("")}</div>` : "";
  return `<div class="media-stack">${heroImg}${thumbHtml}</div>`;
}

function firstWorkImage(v) {
  for (const g of v?.masterWorks || []) {
    for (const w of g.works || []) {
      if (w?.imageUrl || w?.thumbnail || w?.image?.url) return w;
    }
  }
  for (const w of v?.spotlightWorks || []) {
    if (w?.imageUrl || w?.thumbnail || w?.image?.url) return w;
  }
  return null;
}
function representativeImage(v) {
  const cats = v?.categories || [];
  const pool = allVenues().filter(x => x.id !== v?.id && (x.image || firstWorkImage(x)) && (x.categories || []).some(c => cats.includes(c)));
  const candidates = pool.length ? pool : allVenues().filter(x => x.id !== v?.id && (x.image || firstWorkImage(x)));
  if (!candidates.length) return { url: "", alt: v?.title || "", source: "", credit: "" };
  const pick = candidates[Math.abs(hashCode(`${v?.id || v?.title || "openartlas"}-${cats[0] || "culture"}`)) % candidates.length];
  const img = normalizeImageObject(pick.image, pick.title);
  const work = img.url ? null : firstWorkImage(pick);
  const url = img.url || work?.imageUrl || work?.thumbnail || work?.image?.url || "";
  if (!url) return { url: "", alt: v?.title || "", source: "", credit: "" };
  return { url, alt: `${primaryFacetLabel(v)} image`, source: img.source || work?.source || work?.imageSource || url, credit: REPRESENTATIVE_IMAGE_NOTE, representative: true };
}
function hashCode(text) {
  let h = 0;
  for (let i = 0; i < String(text).length; i++) h = ((h << 5) - h + String(text).charCodeAt(i)) | 0;
  return h;
}
function imageCacheGet(id) {
  if (!id) return null;
  if (state.imageCache.has(id)) return state.imageCache.get(id);
  try {
    const raw = localStorage.getItem(`oal_image_${id}`);
    if (!raw) return null;
    const row = JSON.parse(raw);
    if (!row || !row.url || Date.now() - Number(row.at || 0) > 30 * 24 * 60 * 60 * 1000) return null;
    state.imageCache.set(id, row);
    return row;
  } catch (_) { return null; }
}
function imageCacheSet(id, row) {
  if (!id || !row?.url) return;
  const out = { ...row, at: Date.now() };
  state.imageCache.set(id, out);
  try { localStorage.setItem(`oal_image_${id}`, JSON.stringify(out)); } catch (_) {}
}
async function enrichVisibleImages() {
  const visible = state.results.slice(0, IMAGE_LOOKUP_LIMIT).map(r => r.venue).filter(v => v && !venueHeroImage(v, { fallback: false }).url && !state.imageLookups.has(v.id));
  for (const v of visible.slice(0, 16)) {
    state.imageLookups.add(v.id);
    resolveCommonsImage(v).then(row => {
      if (!row?.url) return;
      imageCacheSet(v.id, row);
      updateImageNodes(v.id, row);
    }).catch(() => {});
  }
}
function updateImageNodes(id, img) {
  document.querySelectorAll(`[data-image-id="${cssEscape(id)}"]`).forEach(node => {
    node.classList.remove("image-missing", "representative");
    node.innerHTML = `<div class="media-stack"><img class="main-photo" src="${esc(img.url)}" alt="${esc(img.alt || "Venue image")}" loading="lazy"></div><figcaption>${esc(img.credit || "Wikimedia Commons image candidate")}</figcaption>`;
  });
}
async function resolveCommonsImage(v) {
  if (!window.fetch) return null;
  for (const query of commonsImageQueries(v)) {
    const params = new URLSearchParams({
      action: "query", format: "json", origin: "*", generator: "search",
      gsrnamespace: "6", gsrlimit: "8", gsrsearch: query,
      prop: "imageinfo", iiprop: "url|extmetadata|mime", iiurlwidth: "840"
    });
    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`, { cache: "force-cache" });
    if (!res.ok) continue;
    const json = await res.json();
    const pages = Object.values(json.query?.pages || {});
    const candidates = pages.map(page => commonsCandidate(v, page)).filter(Boolean).sort((a, b) => b.score - a.score);
    if (candidates[0]) return candidates[0];
  }
  return null;
}
function commonsImageQueries(v) {
  const clean = value => String(value || "").replace(/[\n\r|{}\[\]\^~*]/g, " ").trim();
  const titleText = clean(v?.title);
  const cityText = clean(v?.city);
  const cat = primaryFacetLabel(v);
  const countryText = clean(v?.country);
  return uniq([
    `${titleText} ${cityText}`,
    `${titleText} ${countryText}`,
    `${titleText} museum`,
    `${titleText}`
  ].map(x => x.replace(/\s+/g, " ").trim()).filter(x => x.length >= 4)).slice(0, 4);
}
function commonsCandidate(v, page) {
  const info = page.imageinfo?.[0];
  const url = info?.thumburl || info?.url;
  const pageTitle = page.title || "";
  const mime = info?.mime || "";
  if (!url || /svg|pdf|djvu|tiff/i.test(mime) || /\.(svg|pdf|djvu|tif|tiff)$/i.test(url)) return null;
  if (/logo|map|floor|plan|icon|coat.of.arms|seal|flag|diagram|route|qr/i.test(pageTitle)) return null;
  const hay = norm(`${pageTitle} ${info?.descriptionurl || ""}`);
  const titleTokens = norm(v.title).split(" ").filter(x => x.length > 2);
  const city = norm(v.city);
  let score = 0;
  for (const t of titleTokens) if (hay.includes(t)) score += 10;
  if (city && hay.includes(city)) score += 12;
  if (/interior|exterior|building|museum|gallery|collection|fassade|facade|kunst|musee|museo/i.test(pageTitle)) score += 8;
  if (/poster|ticket|logo|map/i.test(pageTitle)) score -= 18;
  if (score < Math.min(14, titleTokens.length * 5)) return null;
  return { url, alt: pageTitle.replace(/^File:/, ""), source: info.descriptionurl || url, credit: commonsCredit(info), exact: true, score };
}
function commonsCredit(info) {
  const meta = info?.extmetadata || {};
  const artist = stripHtml(meta.Artist?.value || meta.Credit?.value || "Wikimedia Commons");
  const license = stripHtml(meta.LicenseShortName?.value || meta.UsageTerms?.value || "open image candidate");
  return `${artist}${license ? " | " + license : ""}`.slice(0, 180);
}
function stripHtml(value) { return String(value || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); }
function cssEscape(value) {
  if (window.CSS?.escape) return CSS.escape(value);
  return String(value).replace(/[^a-zA-Z0-9_-]/g, ch => "\\" + ch);
}
function initials(text) {
  const words = String(text || "").replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const out = words.filter(w => !/^(the|of|and|museum|gallery|kunst|musee|museo)$/i.test(w)).slice(0, 2).map(w => w[0]).join("");
  return (out || words.slice(0, 2).map(w => w[0]).join("") || "FF").toUpperCase();
}
function workImage(w) { return w?.imageUrl || w?.thumbnail || w?.image?.url || ""; }
function artworkStrip(cards) {
  const rows = (cards || []).slice(0, 3).map(w => {
    const img = workImage(w);
    const source = [w.source, w.imageSource, w.image?.sourceUrl].find(validUrl) || "";
    const image = img ? `<img src="${esc(img)}" alt="${esc(w.title || "Artwork")}" loading="lazy" onerror="this.remove();this.closest('.work-tile').classList.add('text-only')">` : "";
    const date = w.date ? `, ${esc(w.date)}` : "";
    const sourceLink = source ? `<a href="${esc(source)}" target="_blank" rel="noopener">Source</a>` : "";
    const note = w.valueNote || w.rightsNote || w.medium || "Collection highlight. Verify current display before visiting.";
    return `<article class="work-tile ${img ? "" : "text-only"}">${image}<div><strong>${esc(w.title || "Collection highlight")}</strong><span>${esc(w.artist || w.master || "Collection")}${date}</span><em>${esc(note)}</em>${sourceLink}</div></article>`;
  }).join("");
  if (!rows) return "";
  return `<section class="work-shelf" aria-label="Top artwork highlights"><div class="shelf-label">Top 3 works to know</div><div class="work-strip">${rows}</div></section>`;
}

function handleClick(e) {
  const rate = e.target.closest("[data-rate]");
  if (rate) {
    e.preventDefault();
    e.stopPropagation();
    rateVenue(rate.dataset.rate, Number(rate.dataset.value || 0));
    return;
  }
  const i = e.target.closest("[data-ics]");
  if (i) {
    const v = findVenue(i.dataset.ics);
    if (v) dlVenue(v);
    return;
  }
  const f = e.target.closest("[data-focus]");
  if (f) {
    const v = findVenue(f.dataset.focus);
    if (v) focusMap(v);
    return;
  }
  const live = e.target.closest("[data-live-city]");
  if (live) {
    const label = live.dataset.liveCity || "";
    const cityName = label.split(",")[0]?.trim() || label;
    if (els.city) {
      const match = [...els.city.options].find(o => o.value === label || norm(o.textContent) === norm(label) || norm(o.value).startsWith(norm(cityName)));
      if (match) els.city.value = match.value;
    }
    if (els.query) els.query.value = `city:${cityName} local gems`;
    liveCitySearch(false);
    return;
  }
  const d = e.target.closest("[data-detail]");
  if (d) { openDetail(d.dataset.detail); return; }
  const cardNode = e.target.closest(".venue-card, .top-card, .artist-mini");
  if (cardNode && cardNode.dataset.id && !e.target.closest("a,button,details,summary,input,select,label")) openDetail(cardNode.dataset.id);
}

function openDetail(id) {
  const v = findVenue(id);
  if (!v || !els.detailDrawer || !els.detailContent) return;
  state.activeDetailId = id;
  const r = state.results.find(x => x.venue.id === id) || { venue: v, open: getOpen(v, pickStart(), pickEnd()), free: getFree(v, pickStart(), pickEnd(), els.audience.value || "all"), budget: getBudget(v, els.audience.value || "all"), distanceKm: state.loc ? km(state.loc.lat, state.loc.lon, v.lat, v.lon) : null };
  els.detailContent.innerHTML = detailMarkup(r, pickStart(), pickEnd(), els.audience.value || "all");
  els.detailDrawer.hidden = false;
  if (els.detailBackdrop) els.detailBackdrop.hidden = false;
  requestAnimationFrame(() => { els.detailDrawer.classList.add("open"); els.detailBackdrop?.classList.add("open"); });
  enrichVisibleImages();
  refreshRatingFor(id).catch(() => {});
}

function closeDetail() {
  if (!els.detailDrawer) return;
  els.detailDrawer.classList.remove("open");
  els.detailBackdrop?.classList.remove("open");
  setTimeout(() => { if (els.detailDrawer) els.detailDrawer.hidden = true; if (els.detailBackdrop) els.detailBackdrop.hidden = true; }, 180);
}

function detailMarkup(r, start, end, audienceValue) {
  const v = r.venue;
  const active = activeEx(v, start, end).slice(0, 6);
  const eventRows = activeFreeEvents(v, start, end).slice(0, 6);
  const feature = starFeature(v, active, r);
  const hero = venueHeroImage(v, { fallback: false });
  const image = hero.url ? `<figure class="detail-media" data-image-id="${esc(v.id)}"><img src="${esc(hero.url)}" alt="${esc(hero.alt || v.title)}" loading="lazy"><figcaption>${esc(hero.credit || "Open image source")}</figcaption></figure>` : `<figure class="detail-media logo-only"><img src="./public/assets/openartlas-logo-watermark.png" alt=""><figcaption>${esc(primaryFacetLabel(v))}</figcaption></figure>`;
  const names = displayNames(v).slice(0, 12);
  const essentials = venueEssentials(v, active).slice(0, 3);
  const works = topWorks(v).slice(0, 3);
  const sources = uniq([...(v.sourceLinks || []), v.officialSite, v.bookingUrl, v.contact?.contactUrl, ...Object.values(v.social || {}), r.free?.occurrences?.[0]?.source, hero.source, ...workSources(v)].filter(Boolean)).filter(goodUrl).slice(0, 12);
  return `${image}<div class="detail-main" style="--accent:${primary(v)}">
    <div class="kicker-line"><span class="category-pill">${esc(primaryFacetLabel(v))}</span><span>${esc(v.city)}, ${esc(v.country)}${r.distanceKm != null ? " / " + esc(dist(r.distanceKm)) : ""}</span></div>
    <h2>${esc(v.title)}</h2>
    <p class="detail-summary">${esc(venueDescription(v))}</p>
    <section class="star-slot detail-star"><span>${esc(feature.label)}</span><strong>${esc(feature.title)}</strong><p>${esc(feature.detail)}</p></section>
    ${ratingPanel(v)}
    ${essentials.length ? `<section class="detail-section"><span>Top 3 essentials</span><ol class="essential-list">${essentials.map(x => `<li><strong>${esc(x.title)}</strong><p>${esc(x.detail)}</p>${x.source ? `<a href="${esc(x.source)}" target="_blank" rel="noopener">Source</a>` : ""}</li>`).join("")}</ol></section>` : ""}
    ${names.length ? `<section class="detail-section"><span>${esc(nameIndexLabel(v))}</span>${tagListMarkup(names, "person-tags detail-tags")}</section>` : ""}
    ${styleTags(v).length ? `<section class="detail-section"><span>Era, style, and time cluster</span>${tagListMarkup(styleTags(v), "cluster-tags detail-tags")}</section>` : ""}
    <section class="detail-grid">${detailHours(v, r)}${detailPrices(v, r, audienceValue)}${detailFreePath(v, r)}${v.address ? `<div><span>Address</span><strong>${esc(v.address)}</strong></div>` : ""}</section>
    ${contactMarkup(v)}
    ${eventRows.length ? `<section class="detail-section free-events"><span>Free events</span>${eventRows.map(e => `<article class="detail-row"><strong>${esc(e.title || "Free event")}</strong><p>${esc(dateRange(e.start, e.end || e.start))}${e.time ? " · " + esc(e.time) : ""}${e.location ? " · " + esc(e.location) : ""}${e.priceText ? " · " + esc(e.priceText) : ""}</p>${goodUrl(e.source || e.url) ? `<a href="${esc(e.source || e.url)}" target="_blank" rel="noopener">Official event</a>` : ""}</article>`).join("")}</section>` : ""}
    ${active.length ? `<section class="detail-section"><span>Current exhibitions</span>${active.map(e => `<article class="detail-row"><strong>${esc(e.title || "Exhibition")}</strong><p>${esc(dateRange(e.start, e.end))}${e.artists?.length ? " · " + esc(e.artists.slice(0, 4).join(", ")) : ""}${e.priceNote ? " · " + esc(e.priceNote) : ""}</p></article>`).join("")}</section>` : ""}
    ${works.length ? `<section class="detail-section"><span>Top artworks or collection objects</span><div class="detail-works">${works.map(w => detailWorkTile(w)).join("")}</div></section>` : ""}
    <div class="card-actions detail-actions"><button class="ics" data-ics="${esc(v.id)}">Save ICS</button><button data-focus="${esc(v.id)}">Show on map</button><a class="transit-link" href="${esc(transitUrl(v))}" target="_blank" rel="noopener">Transit</a>${v.officialSite && validUrl(v.officialSite) ? `<a href="${esc(v.officialSite)}" target="_blank" rel="noopener">Official</a>` : ""}</div>
    ${reviewLinksMarkup(v)}
    ${sources.length ? `<section class="detail-section sources"><span>Sources</span><ol>${sources.map(src => `<li><a href="${esc(src)}" target="_blank" rel="noopener">${esc(cleanSourceLabel(src))}</a></li>`).join("")}</ol></section>` : ""}
  </div>`;
}

function goodUrl(url) { return /^https?:\/\//i.test(String(url || "")); }
function cleanSourceLabel(url) {
  try { const u = new URL(url); return u.hostname.replace(/^www\./, "") + u.pathname.split("/").filter(Boolean).slice(0, 2).map(x => "/" + x).join(""); } catch (_) { return url; }
}

function reviewLinksMarkup(v) {
  const links = reviewLinks(v);
  if (!links.length) return "";
  return `<section class="detail-section review-links"><span>Third-party review links</span><div class="review-link-row">${links.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener nofollow">${esc(x.label)}</a>`).join("")}</div></section>`;
}
function reviewLinks(v) {
  const q = encodeURIComponent([v.title, v.city, v.country].filter(Boolean).join(" "));
  const out = [];
  if (q) {
    out.push({ label: "Google reviews", url: `https://www.google.com/maps/search/?api=1&query=${q}` });
    out.push({ label: "Tripadvisor", url: `https://www.tripadvisor.com/Search?q=${q}` });
  }
  return out;
}
function isUnesco(v) { return (v.categories || []).includes("unesco") || (v.tags || []).some(t => /unesco|world heritage/i.test(String(t))) || /unesco world heritage/i.test(`${v.summary || ""} ${v.teaser || ""}`); }
function isWorldClass(v) { return isUnesco(v) || Number(v.prominence || 0) >= 86 || (v.tags || []).some(t => /world.class|popular|major|iconic|must-see/i.test(String(t))) || publicRatingFor(v)?.rating >= 4.6; }

function venueDescription(v) {
  const summary = String(v.summary || "").trim();
  const teaser = String(v.teaser || "").trim();
  const base = summary || teaser;
  if (base) return expandDescription(base, v);
  return expandDescription(`${v.title} is a ${primaryFacetLabel(v).toLowerCase()} venue in ${v.city}, ${v.country}.`, v);
}
function expandDescription(base, v) {
  const names = displayNames(v).slice(0, 4);
  const works = topWorks(v).slice(0, 3).map(w => w.title).filter(Boolean);
  const clusters = styleTags(v).slice(0, 4);
  const bits = [base.replace(/\s+/g, " ").trim()];
  if (names.length) bits.push(`People to trace here: ${names.join(", ")}.`);
  if (works.length) bits.push(`Top objects to check before arrival: ${works.join(", ")}.`);
  if (clusters.length) bits.push(`Cluster: ${clusters.join(", ")}.`);
  bits.push("The practical layer below keeps hours, fares, free access paths, contact, route, and sources in one place.");
  return bits.join(" ");
}
function venueEssentials(v, active = []) {
  const out = [];
  for (const ev of activeFreeEvents(v, pickStart(), pickEnd()).slice(0, 3)) out.push({ title: ev.title || "Free event", detail: `${dateRange(ev.start, ev.end || ev.start)}${ev.time ? " · " + ev.time : ""}${ev.priceText ? " · " + ev.priceText : ""}`, source: ev.source || ev.url });
  for (const e of active || []) out.push({ title: e.title || "Current exhibition", detail: `${dateRange(e.start, e.end)}${e.artists?.length ? " · " + e.artists.slice(0, 3).join(", ") : ""}${e.priceNote ? " · " + e.priceNote : ""}`.trim(), source: e.source || e.url || v.officialSite });
  for (const w of topWorks(v)) out.push({ title: w.title || w.artist || "Collection highlight", detail: `${w.artist || w.master || "Collection"}${w.date ? " · " + w.date : ""}${w.valueNote ? " · " + w.valueNote : ""}`, source: w.source || w.imageSource || v.officialSite });
  for (const n of displayNames(v).slice(0, 3)) out.push({ title: n, detail: `${nameIndexLabel(v).replace(/ to (see|know)/i, "")} signal for this venue. Check the official page for current display status.`, source: v.officialSite || (v.sourceLinks || [])[0] });
  if (!out.length) out.push({ title: primaryFacetLabel(v), detail: venueDescription(v), source: v.officialSite || (v.sourceLinks || [])[0] });
  return out.slice(0, 3);
}
function topWorks(v) {
  const rows = [];
  for (const g of v.masterWorks || []) for (const w of g.works || []) rows.push({ master: g.master, ...w });
  for (const w of v.spotlightWorks || []) rows.push(w);
  const seen = new Set();
  return rows.filter(w => { const k = norm(`${w.title} ${w.artist || w.master}`); if (!k || seen.has(k)) return false; seen.add(k); return true; });
}
function detailWorkTile(w) {
  const img = workImage(w);
  const image = img ? `<img src="${esc(img)}" alt="${esc(w.title || "Collection object")}" loading="lazy">` : `<div class="work-placeholder">open</div>`;
  return `<article class="detail-work">${image}<div><strong>${esc(w.title || "Collection object")}</strong><p>${esc([w.artist || w.master, w.date].filter(Boolean).join(" · "))}</p>${w.valueNote ? `<em>${esc(w.valueNote)}</em>` : ""}${goodUrl(w.source || w.imageSource) ? `<a href="${esc(w.source || w.imageSource)}" target="_blank" rel="noopener">Source</a>` : ""}</div></article>`;
}
function detailHours(v, r) {
  if (v.hoursUnknown || r.open?.unknown) return "";
  const weekly = hoursText(v.weeklyHours);
  const first = r.open?.firstOpen;
  const next = first?.hours?.[0] ? `${DAYS[parseDate(first.date).getDay()]} ${first.hours[0][0]} to ${first.hours[0][1]}` : (r.open?.anyOpen ? "Open during stay" : "Closed during stay");
  return `<div><span>Opening hours</span><strong>${esc(next)}</strong>${weekly ? `<p>${esc(weekly)}</p>` : ""}</div>`;
}
function hoursText(weekly) {
  const rows = [];
  for (const k of [1,2,3,4,5,6,0]) {
    const slots = weekly?.[String(k)] || [];
    if (slots.length) rows.push(`${DAYS[k].slice(0,3)} ${slots.map(x => x.join("-")) .join(", ")}`);
  }
  return rows.slice(0, 7).join(" · ");
}
function detailPrices(v, r, audienceValue) {
  const rules = v.priceRules || [];
  if (!rules.length && !r.budget?.hasBudget) return "";
  const first = rules[0] || r.budget.rules[0];
  return `<div><span>Fares</span><strong>${esc(first?.label || "Ticket rule available")}</strong>${first?.scope ? `<p>${esc(first.scope)}</p>` : ""}</div>`;
}
function detailFreePath(v, r) {
  if (!r.free?.hasFree) return "";
  const x = r.free.occurrences?.[0];
  return `<div><span>How to make it free</span><strong>${esc(x ? formatOcc(x, true) : "Free rule found")}</strong>${x?.label ? `<p>${esc(x.label)}</p>` : ""}</div>`;
}



function buildDataStats(data) {
  const venues = data?.venues || [];
  const coverage = data?.coverage || {};
  const countRules = venues.reduce((n, v) => n + ((v.priceRules || v.freeRules || []).length ? 1 : 0), 0);
  const hours = venues.filter(v => v.weeklyHours && Object.keys(v.weeklyHours || {}).length).length;
  const images = venues.filter(v => v.image?.url || v.image || (v.masterWorks || []).some(g => (g.works || []).some(w => w.imageUrl || w.thumbnail || w.image?.url)) || (v.spotlightWorks || []).some(w => w.imageUrl || w.thumbnail || w.image?.url)).length;
  const works = venues.filter(v => (v.masterWorks || v.worksByMaster || []).length || (v.spotlightWorks || []).length).length;
  const galleries = venues.filter(v => (v.categories || []).map(normCat).includes("gallery") || /gallery|galerie/i.test(v.title || "")).length;
  const unesco = venues.filter(v => (v.categories || []).map(normCat).includes("unesco") || (v.tags || []).some(t => /unesco|world heritage/i.test(String(t)))).length;
  const popular = venues.filter(v => Number(v.prominence || 0) >= 86 || (v.tags || []).some(t => /popular|world.class|unesco/i.test(String(t)))).length;
  const events = venues.filter(v => (v.freeEvents || []).length).length;
  const cities = coverage.cities || uniq(venues.map(v => `${v.city}, ${v.country}`)).length;
  const countries = coverage.countries || uniq(venues.map(v => v.country)).length;
  return {
    updatedAt: data?.updatedAt || new Date().toISOString(),
    version: data?.version || "27.0.0",
    loadedVenues: coverage.loadedVenues || venues.length,
    fullAtlasVenues: coverage.fullAtlasVenues || coverage.loadedVenues || venues.length,
    cityCenters: coverage.cityCenters || (data?.cityCenters || []).length,
    cities,
    countries,
    freeRuleVenues: coverage.freeRuleVenues || countRules,
    hoursVenues: coverage.hoursVenues || hours,
    imageVenues: coverage.imageVenues || images,
    artworkVenues: coverage.masterWorkVenues || works,
    galleryVenues: coverage.galleryVenues || galleries,
    freeEventVenues: coverage.freeEventVenues || events,
    unescoVenues: coverage.unescoSites || coverage.unescoVenues || unesco,
    popularVenues: coverage.popularVenues || popular,
    refreshCadence: "Scheduled every 6 hours plus overnight UTC"
  };
}
function renderRefreshStats() {
  const x = state.dataStats || buildDataStats({ venues: state.venues || [] });
  const when = formatRefreshTime(x.updatedAt);
  if (els.refreshStatsText) els.refreshStatsText.textContent = `${when}. ${Number(x.loadedVenues || 0).toLocaleString()} launch venues, ${Number(x.fullAtlasVenues || x.loadedVenues || 0).toLocaleString()} atlas records, ${Number(x.cities || 0).toLocaleString()} cities, ${Number(x.countries || 0).toLocaleString()} countries.`;
  if (els.refreshStatsDetail) els.refreshStatsDetail.textContent = `${Number(x.freeRuleVenues || 0).toLocaleString()} free-rule venues · ${Number(x.freeEventVenues || 0).toLocaleString()} free-event venues · ${Number(x.unescoVenues || 0).toLocaleString()} UNESCO sites · ${Number(x.popularVenues || 0).toLocaleString()} popular tags · ${Number(x.hoursVenues || 0).toLocaleString()} imported hours · ${Number(x.imageVenues || 0).toLocaleString()} image-ready · ${Number(x.artworkVenues || 0).toLocaleString()} artwork shelves · ${Number(x.galleryVenues || 0).toLocaleString()} galleries · ${x.refreshCadence}.`;
}
function formatRefreshTime(value) {
  const d = new Date(value || Date.now());
  if (Number.isNaN(d.getTime())) return "Refresh time unavailable";
  return `Last build ${d.toISOString().replace("T", " ").slice(0, 16)} UTC`;
}
function readRatings() { return {}; }
function ratingEndpoint() {
  return window.OPENARTLAS_RATING_ENDPOINT || window.OPENARTLAS_RUNTIME?.ratingEndpoint || RATING_ENDPOINT_PATH;
}
function ratingValue(v) {
  return { user: userRatingFor(v?.id), server: serverRatingFor(v), launch: externalRatingFor(v), public: publicRatingFor(v) };
}
function ratingBadge(v) {
  const user = userRatingFor(v.id);
  const pub = publicRatingFor(v);
  if (user) return `<span class="badge rate-mini">★ ${Number(user).toFixed(0)}/5</span>`;
  if (pub) return `<span class="badge rate-mini">★ ${Number(pub.rating).toFixed(1)}</span>`;
  return `<span class="badge rate-mini" data-detail="${esc(v.id)}">Rate</span>`;
}
function ratingPanel(v) {
  return `<section class="rating-panel"><span>openARTlas score</span>${ratingMarkup(v, "detail")}</section>`;
}
function buildRefreshMeta(data) {
  const stats = buildDataStats(data || {});
  return { generatedAt: stats.updatedAt, sourceRun: stats.refreshCadence, counts: { venues: stats.loadedVenues, cities: stats.cities, countries: stats.countries, images: stats.imageVenues, hours: stats.hoursVenues, prices: stats.freeRuleVenues, galleries: stats.galleryVenues, freeEventVenues: stats.freeEventVenues, artworkShelves: stats.artworkVenues } };
}

function restrictedFrameContext() {
  try { return window.top !== window.self; } catch (_) { return true; }
}
function locationDiagnosticText() {
  if (!navigator.geolocation) return "This browser has no Geolocation API. Search by city.";
  if (!locationSecureContext()) return "Location needs HTTPS or localhost. GitHub Pages is OK.";
  if (restrictedFrameContext()) return "This embedded preview may block the geolocation permission sheet. Tap Open full page, then Use my location.";
  return "Ready. Tap Use my location and accept the browser prompt. If no sheet appears, open the full page or search by city.";
}
function showLocationPrompt(mode = "ready") {
  if (!els.locationPrompt) return;
  els.locationPrompt.hidden = false;
  els.locationPrompt.classList.toggle("location-prompt-error", mode === "error");
  els.locationPrompt.classList.toggle("location-prompt-ready", mode !== "error");
  if (els.gateDiagnostic) els.gateDiagnostic.textContent = locationDiagnosticText();
}
function hideLocationPrompt(keepChoice = true) {
  if (!els.locationPrompt) return;
  els.locationPrompt.hidden = true;
  if (!keepChoice) els.locationPrompt.classList.remove("location-prompt-error", "location-prompt-ready");
}
function updateLocationButtons(message = "") {
  const text = message || locationDiagnosticText();
  if (els.gateDiagnostic) els.gateDiagnostic.textContent = text;
  if (els.locationPrompt) {
    els.locationPrompt.classList.toggle("location-prompt-error", /blocked|denied|HTTPS|not available|unavailable/i.test(text));
    els.locationPrompt.classList.toggle("location-prompt-ready", !/blocked|denied|HTTPS|not available|unavailable/i.test(text));
  }
}
async function currentGeoPermissionState() {
  if (!navigator.permissions?.query) return "unknown";
  try {
    const permission = await navigator.permissions.query({ name: "geolocation" });
    return permission.state || "unknown";
  } catch (_) {
    return "unknown";
  }
}
function activateLocationFirst(run = true) {
  if (!state.loc) return;
  if (els.city) els.city.value = "__nearby";
  if (els.sortMode) els.sortMode.value = "nearby";
  status(locationText());
  if (run) runSearch();
}
async function initLocationGate() {
  if (state.loc) {
    hideLocationPrompt();
    hideLocationGate();
    activateLocationFirst(true);
    setTimeout(() => liveNearbySearch(true), 650);
    return;
  }
  showLocationPrompt(locationSecureContext() ? "ready" : "error");
  updateLocationButtons();
  const permission = await currentGeoPermissionState();
  if (permission === "granted") {
    await tryAutoLocation();
    return;
  }
  if (permission === "denied") {
    status("Location is blocked for this site. Enable it in browser settings or search by city.");
    showLocationPrompt("error");
    showLocationGate();
    return;
  }
  // Mobile browsers usually require a user gesture before showing the native permission sheet.
  // Always surface the explicit startup gate. Do not hide it behind an older world-mode cookie.
  status(locationSecureContext() ? "Tap Use my location to rank culture around you." : "This preview cannot request location. Use HTTPS, GitHub Pages, or localhost.");
  showLocationGate();
}
function showLocationGate() {
  if (!els.locationGate) return;
  els.locationGate.hidden = false;
  requestAnimationFrame(() => els.locationGate.classList.add("show"));
}
function hideLocationGate() {
  if (!els.locationGate) return;
  els.locationGate.classList.remove("show");
  setTimeout(() => { els.locationGate.hidden = true; }, 160);
}
function rememberLocationChoice(choice) {
  setCookie(IMAGE_COOKIE, choice, 180);
  try { localStorage.setItem(IMAGE_COOKIE, choice); } catch (_) {}
}
function readLocationChoice() {
  try { return getCookie(IMAGE_COOKIE) || localStorage.getItem(IMAGE_COOKIE) || ""; } catch (_) { return getCookie(IMAGE_COOKIE); }
}
function requestLocation(auto = false) {
  rememberLocationChoice("nearby-requested");
  hideLocationGate();
  showLocationPrompt(locationSecureContext() ? "ready" : "error");
  status(locationSecureContext() ? "Requesting browser permission now." : "Location needs HTTPS, GitHub Pages, or localhost.");
  locate(auto);
}
function setCookie(name, value, days) {
  const maxAge = Math.max(1, days) * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
}
function getCookie(name) {
  const prefix = `${name}=`;
  return document.cookie.split(";").map(x => x.trim()).find(x => x.startsWith(prefix))?.slice(prefix.length) || "";
}
async function tryAutoLocation() {
  if (state.loc) {
    hideLocationPrompt();
    activateLocationFirst(true);
    setTimeout(() => liveNearbySearch(true), 650);
    return;
  }
  if (!navigator.geolocation) {
    status("Location is not available in this browser. Search by city.");
    showLocationPrompt("error");
    return;
  }
  if (!locationSecureContext()) {
    status("Location needs HTTPS or localhost. Deploy to GitHub Pages or use localhost for testing.");
    showLocationPrompt("error");
    updateLocationButtons("Location needs HTTPS or localhost. GitHub Pages is OK.");
    return;
  }
  const permission = await currentGeoPermissionState();
  if (permission === "granted") locate(true);
  else if (permission === "denied") {
    status("Location is blocked for this site. Enable it in browser settings or search by city.");
    showLocationPrompt("error");
  } else {
    status("Tap Use my location. Mobile browsers show permission only after this tap.");
    showLocationPrompt("ready");
  }
}

function findVenue(id) { return allVenues().find(v => v.id === id); }

function locationSecureContext() {
  return Boolean(window.isSecureContext || ["localhost", "127.0.0.1", "::1"].includes(location.hostname));
}
function setLocationBusy(busy) {
  [els.locateMe, els.mobileNearMe, els.gateUseLocation, els.locationPromptUse].filter(Boolean).forEach(btn => { btn.disabled = busy; });
}
function locate(auto = false) {
  hideLocationGate();
  if (!navigator.geolocation) {
    status("Location is not available in this browser. Search by city or try another mobile browser.");
    showLocationPrompt("error");
    updateLocationButtons("This browser has no Geolocation API. Search by city.");
    return;
  }
  if (!locationSecureContext()) {
    status("Location is blocked in this preview. Open full page, use HTTPS/GitHub Pages, or search by city.");
    showLocationPrompt("error");
    updateLocationButtons("Location needs HTTPS or localhost. GitHub Pages is OK.");
    return;
  }
  setLocationBusy(true);
  if (!auto) status("Requesting browser location permission.");
  const success = async pos => {
    setLocation(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy || null);
    hideLocationPrompt();
    await liveNearbySearch(true);
    setLocationBusy(false);
  };
  const failure = err => {
    if ((err.code === 2 || err.code === 3) && !state.locationLowAccuracyTried) {
      state.locationLowAccuracyTried = true;
      status("High accuracy location failed. Trying a faster mobile fallback.");
      navigator.geolocation.getCurrentPosition(success, finalLocationFailure, { enableHighAccuracy: false, timeout: 22000, maximumAge: 900000 });
      return;
    }
    finalLocationFailure(err);
  };
  const finalLocationFailure = err => {
    if (err.code === 1) rememberLocationChoice("world");
    const message = err.code === 1 ? "Location permission denied. Enable it in browser settings, open the full page, or search by city." : err.code === 2 ? "Location unavailable. Move outdoors, open the full page, try again, or search by city." : "Location request timed out. Tap Use my location again or search by city.";
    status(message);
    showLocationPrompt("error");
    updateLocationButtons(message);
    setLocationBusy(false);
    runSearch();
  };
  const request = () => { state.locationLowAccuracyTried = false; navigator.geolocation.getCurrentPosition(success, failure, { enableHighAccuracy: true, timeout: 15000, maximumAge: 300000 }); };
  if (navigator.permissions?.query) {
    navigator.permissions.query({ name: "geolocation" }).then(permission => {
      if (permission.state === "denied") failure({ code: 1 });
      else request();
    }).catch(request);
  } else {
    request();
  }
}

function setLocation(lat, lon, accuracy) {
  state.loc = { lat, lon, accuracy, at: Date.now() };
  if (els.query && !els.query.value.trim()) els.query.value = "near me free";
  hideLocationPrompt();
  rememberLocationChoice("nearby");
  if (typeof sessionStorage !== "undefined") sessionStorage.setItem("openartlasLocation", JSON.stringify(state.loc));
  activateLocationFirst(true);
  if (state.map && window.maplibregl) state.map.flyTo({ center: [lon, lat], zoom: 12, duration: 900 });
}

function restoreLocation() {
  try {
    const saved = typeof sessionStorage !== "undefined" ? JSON.parse(sessionStorage.getItem("openartlasLocation") || "null") : null;
    if (saved && Number.isFinite(saved.lat) && Number.isFinite(saved.lon) && Date.now() - saved.at < 6 * 60 * 60 * 1000) state.loc = saved;
  } catch (_) {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem("openartlasLocation");
  }
}

function clearLoc() {
  state.loc = null;
  if (typeof sessionStorage !== "undefined") sessionStorage.removeItem("openartlasLocation");
  rememberLocationChoice("world");
  if (els.city.value === "__nearby") els.city.value = "";
  if (els.sortMode.value === "nearby") els.sortMode.value = "smart";
  status("Nearby off. Tap Use my location to rank places around you.");
  showLocationPrompt("ready");
  if (state.userMarker) { state.userMarker.remove(); state.userMarker = null; }
  runSearch();
}

function locationText() { return `Nearby on.${state.loc?.accuracy ? " Accuracy about " + Math.round(state.loc.accuracy) + " m." : ""}`; }
function status(m) { if (els.locationStatus) els.locationStatus.textContent = m; }

function autoStartLocationIfAllowed() {
  if (state.loc) {
    if (els.city) els.city.value = "__nearby";
    if (els.sortMode) els.sortMode.value = "nearby";
    status(locationText());
    setTimeout(() => liveNearbySearch(true), 450);
    return;
  }
  if (!navigator.geolocation || (!window.isSecureContext && !["localhost", "127.0.0.1"].includes(location.hostname))) { showLocationPrompt("error"); return; }
  currentGeoPermissionState().then(permission => {
    if (permission === "granted") locate(true);
    else { showLocationPrompt("ready"); status("Location ready. Tap Use my location to rank nearby culture first."); }
  }).catch(() => showLocationPrompt("ready"));
}

async function liveNearbySearch(auto = false) {
  if (!state.loc) { status("Use my location first. If this preview blocks permission, open the full page or search by city."); showLocationPrompt(locationSecureContext() ? "ready" : "error"); return 0; }
  if (state.liveFetching) return 0;
  const parsed = parseQuery(els.query?.value || "");
  const base = Math.max(1, Math.min(effectiveRadiusKm(parsed) || 5, 100));
  const radii = uniq([base, 5, 10, 25, 50, 100].filter(k => k >= base || k === base)).map(Number).sort((a,b) => a-b);
  state.liveFetching = true;
  if (els.liveSearchButton) els.liveSearchButton.disabled = true;
  let total = 0;
  let lastError = "";
  try {
    for (const radiusKm of radii) {
      const added = await fetchLiveNearbyRadius(radiusKm, auto);
      total += added;
      if (added > 0) {
        if (radiusKm > base) {
          state.radiusOverrideKm = radiusKm;
          state.effectiveRadiusKm = radiusKm;
          state.nearbyAutoExpanded = true;
          status(`Live nearby expanded from ${formatKm(base)} to ${formatKm(radiusKm)} and added ${added} places.`);
        }
        runSearch();
        return total;
      }
    }
  } catch (err) {
    lastError = err?.message || "";
  } finally {
    state.liveFetching = false;
    if (els.liveSearchButton) els.liveSearchButton.disabled = false;
  }
  status(lastError ? `Live nearby search failed. Ranked atlas fallback still shows the closest named culture venue. ${lastError}` : `No new live OSM places inside ${formatKm(radii[radii.length - 1])}. Ranked atlas fallback still shows the closest named culture venue.`);
  runSearch();
  return 0;
}

async function fetchLiveNearbyRadius(radiusKm, auto = false) {
  const { lat, lon } = state.loc;
  const radiusMeters = Math.round(radiusKm * 1000);
  const key = `${lat.toFixed(3)}:${lon.toFixed(3)}:${radiusKm}`;
  if (state.liveKey === key) return 0;
  const q = `[out:json][timeout:28];(
node(around:${radiusMeters},${lat},${lon})[tourism~"museum|gallery|attraction|theme_park|viewpoint|zoo|artwork"];
way(around:${radiusMeters},${lat},${lon})[tourism~"museum|gallery|attraction|theme_park|viewpoint|zoo|artwork"];
relation(around:${radiusMeters},${lat},${lon})[tourism~"museum|gallery|attraction|theme_park|viewpoint|zoo|artwork"];
node(around:${radiusMeters},${lat},${lon})[historic];way(around:${radiusMeters},${lat},${lon})[historic];relation(around:${radiusMeters},${lat},${lon})[historic];
node(around:${radiusMeters},${lat},${lon})[leisure~"park|garden|stadium"];
way(around:${radiusMeters},${lat},${lon})[leisure~"park|garden|stadium"];
relation(around:${radiusMeters},${lat},${lon})[leisure~"park|garden|stadium"];
node(around:${radiusMeters},${lat},${lon})[amenity~"arts_centre|theatre|library|marketplace|place_of_worship|community_centre|concert_hall|events_venue|music_venue"];
way(around:${radiusMeters},${lat},${lon})[amenity~"arts_centre|theatre|library|marketplace|place_of_worship|community_centre|concert_hall|events_venue|music_venue"];
relation(around:${radiusMeters},${lat},${lon})[amenity~"arts_centre|theatre|library|marketplace|place_of_worship|community_centre|concert_hall|events_venue|music_venue"];
node(around:${radiusMeters},${lat},${lon})[building~"church|cathedral"];way(around:${radiusMeters},${lat},${lon})[building~"church|cathedral"];relation(around:${radiusMeters},${lat},${lon})[building~"church|cathedral"];
);out center tags 240;`;
  status(auto ? `Nearby on. Searching OpenStreetMap within ${formatKm(radiusKm)}.` : `Searching OpenStreetMap within ${formatKm(radiusKm)}.`);
  const res = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" }, body: new URLSearchParams({ data: q }) });
  if (!res.ok) throw new Error(`Overpass ${res.status}`);
  const json = await res.json();
  const rows = (json.elements || []).map(osmToVenue).filter(Boolean).map(normalizeVenue).filter(Boolean);
  const knownIds = new Set(allVenues().map(v => v.id));
  const knownNames = new Set(allVenues().map(v => `${norm(v.title)}|${v.lat.toFixed(3)}|${v.lon.toFixed(3)}`));
  const added = rows.filter(v => {
    const key = `${norm(v.title)}|${v.lat.toFixed(3)}|${v.lon.toFixed(3)}`;
    if (knownIds.has(v.id) || knownNames.has(key)) return false;
    knownIds.add(v.id); knownNames.add(key); return true;
  });
  state.liveVenues.push(...added);
  state.liveKey = key;
  if (added.length) status(`Live nearby search added ${added.length} OpenStreetMap places within ${formatKm(radiusKm)}.`);
  return added.length;
}


function osmToVenue(el, context = null) {
  const tags = el.tags || {};
  const name = tags.name || tags["name:en"];
  if (!name) return null;
  const lat = Number(el.lat ?? el.center?.lat);
  const lon = Number(el.lon ?? el.center?.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  const cats = inferOsmCats(tags);
  const src = `https://www.openstreetmap.org/${el.type}/${el.id}`;
  const free = tags.fee === "no" || tags.charge === "free";
  const parsedHours = osmOpeningHours(tags.opening_hours);
  const osmNames = osmNameIndex(tags);
  return {
    id: `osm-${el.type}-${el.id}`,
    title: name,
    city: context?.city || tags["addr:city"] || "Near you",
    country: context?.country || tags["addr:country"] || "Live OSM",
    region: context?.region || regionFor(context?.country || tags["addr:country"] || ""),
    address: [tags["addr:housenumber"], tags["addr:street"], context?.city || tags["addr:city"]].filter(Boolean).join(" ") || (context ? `${context.city}, ${context.country}` : "Near you"),
    lat, lon,
    categories: cats,
    eras: tags.historic ? ["historic", "modern"] : ["modern"],
    artists: osmNames,
    masterIndex: osmNames.map(name => ({ name, signal: "osm", note: "Name tagged in OpenStreetMap. Verify official display." })),
    prominence: 46,
    confidence: free ? 0.66 : 0.54,
    summary: `${catLabel(cats[0])} from live OpenStreetMap nearby search. Ticket, exhibition, and closure details need official verification.`,
    officialSite: tags.website || tags.url || "",
    bookingUrl: tags.website || tags.url || "",
    image: null,
    weeklyHours: parsedHours.weeklyHours,
    hoursUnknown: !parsedHours.weeklyHours || !Object.keys(parsedHours.weeklyHours).length,
    rawOpeningHours: parsedHours.raw,
    priceText: free ? "OSM marks fee=no" : (tags.fee === "yes" ? "Paid or ticketed, price not in OSM" : "Official ticket page required"),
    priceRules: free ? [{ type: "always", audiences: ["all"], label: "Tagged fee=no in OpenStreetMap", scope: "access", source: src, confidence: 0.62 }] : [],
    exhibitions: [],
    spotlightWorks: [],
    sourceLinks: [src],
    tags: ["live-osm", ...(context ? ["live-city"] : [])]
  };
}

function osmOpeningHours(raw) {
  const text = String(raw || "").trim();
  if (!text) return { weeklyHours: {}, raw: "" };
  if (/^24\s*\/\s*7$/i.test(text)) return { weeklyHours: alwaysHours(), raw: text };
  const dayNums = { mo: 1, tu: 2, we: 3, th: 4, fr: 5, sa: 6, su: 0 };
  const out = {};
  for (const part of text.split(";")) {
    const m = part.trim().match(/^([A-Za-z]{2}(?:\s*-\s*[A-Za-z]{2})?(?:\s*,\s*[A-Za-z]{2}(?:\s*-\s*[A-Za-z]{2})?)*)\s+(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/);
    if (!m) continue;
    const days = [];
    for (const token of m[1].split(",")) {
      const bits = token.trim().toLowerCase().split("-").map(x => x.trim().slice(0,2));
      if (bits.length === 1 && dayNums[bits[0]] != null) days.push(dayNums[bits[0]]);
      if (bits.length === 2 && dayNums[bits[0]] != null && dayNums[bits[1]] != null) {
        let d = dayNums[bits[0]];
        for (let guard = 0; guard < 7; guard++) { days.push(d); if (d === dayNums[bits[1]]) break; d = (d + 1) % 7; }
      }
    }
    for (const d of uniq(days)) (out[String(d)] ||= []).push([padTime(m[2]), padTime(m[3])]);
  }
  return { weeklyHours: out, raw: text };
}
function padTime(t) { const [h,m] = String(t).split(":"); return `${String(Number(h)).padStart(2,"0")}:${m || "00"}`; }
function osmNameIndex(tags) {
  const raw = [tags.artist_name, tags.artist, tags["artist:name"], tags.architect, tags["architect:name"], tags["name:artist"], tags["wikidata:artist"]].filter(Boolean).join(";");
  return uniq(raw.split(/[;,]/).map(x => x.trim()).filter(x => x && !/^Q\d+$/.test(x))).slice(0, 6);
}

function inferOsmCats(tags) {
  const out = [];
  const t = tags.tourism || "";
  const l = tags.leisure || "";
  if (t.includes("museum")) out.push("museum");
  if (t.includes("gallery")) out.push("gallery", "art");
  if (t.includes("theme_park")) out.push("theme-park");
  if (t.includes("viewpoint")) out.push("viewpoint");
  if (t.includes("artwork")) out.push("public-art", "art");
  if (t.includes("attraction")) out.push("public-space");
  if (t.includes("zoo")) out.push("zoo", "family");
  const a = tags.amenity || "";
  if (a.includes("library")) out.push("library");
  if (a.includes("concert_hall") || a.includes("music_venue")) out.push("concert-hall", "music");
  if (a.includes("events_venue")) out.push("free-event");
  if (a.includes("marketplace")) out.push("market");
  if (a.includes("place_of_worship")) out.push("religious", "church");
  if (a.includes("arts_centre")) out.push("art");
  if (a.includes("theatre")) out.push("theatre", "art");
  if (/opera/i.test(String(tags.name || "") + " " + String(tags.theatre_genre || "") + " " + String(tags["theatre:genre"] || ""))) out.push("opera", "music");
  if (/church|cathedral/i.test(String(tags.building || ""))) out.push("church", "religious");
  if (tags.historic === "memorial") out.push("memorial", "history");
  else if (tags.historic) out.push("history");
  if (l.includes("park")) out.push("park", "public-space");
  if (l.includes("garden")) out.push("garden", "public-space");
  if (l.includes("stadium")) out.push("stadium");
  if (!out.length) out.push("public-space");
  return uniq(out);
}

function initMap() {
  if (!els.mapCanvas) return;
  if (!window.maplibregl) {
    mapLoading();
    loadMap().then(() => { els.mapCanvas.innerHTML = ""; initMap(); }).catch(renderMapFallback);
    return;
  }
  if (state.map) return;
  try {
    els.mapCanvas.innerHTML = "";
    state.map = new maplibregl.Map({ container: "mapCanvas", style: "https://tiles.openfreemap.org/styles/liberty", center: state.loc ? [state.loc.lon, state.loc.lat] : [8.5417, 47.3769], zoom: state.loc ? 11 : 2.2, attributionControl: true });
    state.map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");
    if (maplibregl.GeolocateControl) {
      const geolocate = new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: false, showUserHeading: true });
      geolocate.on("geolocate", e => setLocation(e.coords.latitude, e.coords.longitude, e.coords.accuracy || null));
      state.map.addControl(geolocate, "top-right");
    }
    state.map.on("load", () => { state.mapReady = true; renderMapMarkers(); });
    state.map.on("error", () => { if (!state.mapReady) renderMapFallback(); });
  } catch (_) {
    renderMapFallback();
  }
}
function loadMap() {
  if (window.maplibregl) return Promise.resolve();
  if (state.mapPromise) return state.mapPromise;
  state.mapPromise = new Promise((res, rej) => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css";
    document.head.appendChild(l);
    const s = document.createElement("script");
    let done = false;
    const finish = ok => { if (done) return; done = true; ok ? res() : rej(new Error("Map unavailable")); };
    s.src = "https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js";
    s.async = true;
    s.onload = () => finish(Boolean(window.maplibregl));
    s.onerror = () => finish(false);
    document.head.appendChild(s);
    setTimeout(() => finish(Boolean(window.maplibregl)), 6500);
  });
  return state.mapPromise;
}
function mapLoading() { if (els.mapCanvas.dataset.loading === "1") return; els.mapCanvas.dataset.loading = "1"; els.mapCanvas.innerHTML = `<div class="map-loading">Loading interactive map. Results stay usable below.</div>`; }
function renderMapMarkers() {
  if (!els.mapCanvas) return;
  if (!state.map || !window.maplibregl || !state.mapReady) { if (!state.mapPromise) renderMapFallback(); return; }
  state.markers.forEach(m => m.remove());
  state.markers = [];
  if (state.userMarker) { state.userMarker.remove(); state.userMarker = null; }
  const visible = state.results.slice(0, 120);
  visible.forEach(({ venue, free, open, distanceKm }) => {
    const el = document.createElement("div");
    el.className = "marker-pin";
    el.style.setProperty("--marker-color", open.anyOpen ? (free.hasFree ? "#008c7a" : primary(venue)) : "#8b3418");
    const pop = new maplibregl.Popup({ offset: 18 }).setHTML(`<strong>${esc(venue.title)}</strong><br>${esc(venue.city)}, ${esc(venue.country)}<br>${free.hasFree ? "Free: " + esc(formatOcc(free.occurrences[0])) : "No free match"}${distanceKm != null ? "<br>Distance: " + esc(dist(distanceKm)) : ""}`);
    state.markers.push(new maplibregl.Marker({ element: el }).setLngLat([venue.lon, venue.lat]).setPopup(pop).addTo(state.map));
  });
  if (state.loc) {
    const el = document.createElement("div");
    el.className = "marker-user";
    state.userMarker = new maplibregl.Marker({ element: el }).setLngLat([state.loc.lon, state.loc.lat]).setPopup(new maplibregl.Popup({ offset: 18 }).setHTML("<strong>You are here</strong>")).addTo(state.map);
  }
  fitMap(visible.map(r => r.venue));
}
function renderMapFallback() {
  if (!els.mapCanvas) return;
  const visible = state.results.slice(0, 18);
  els.mapCanvas.dataset.loading = "0";
  els.mapCanvas.innerHTML = `<div class="map-fallback">${visible.map(({ venue, free, distanceKm }) => `<div class="map-fallback-item"><strong>${esc(venue.title)}</strong><br>${esc(venue.city)}, ${esc(venue.country)}${distanceKm != null ? `<br>${esc(dist(distanceKm))} from you` : ""}<br>${free.hasFree ? esc(formatOcc(free.occurrences[0])) : "No free match"}</div>`).join("")}</div>`;
}
function focusMap(v) { document.querySelector("#mapPanel")?.scrollIntoView({ behavior: "smooth", block: "center" }); if (state.map && window.maplibregl) state.map.flyTo({ center: [v.lon, v.lat], zoom: 13, duration: 900 }); }
function fitMap(vs) {
  if (!vs.length || !state.map || !window.maplibregl) return;
  if (vs.length === 1) { state.map.flyTo({ center: [vs[0].lon, vs[0].lat], zoom: 12 }); return; }
  const b = new maplibregl.LngLatBounds();
  vs.forEach(v => b.extend([v.lon, v.lat]));
  if (state.loc) b.extend([state.loc.lon, state.loc.lat]);
  state.map.fitBounds(b, { padding: 70, maxZoom: 12, duration: 700 });
}

function dlVenue(v) { const slot = bestSlot(v, pickStart(), pickEnd(), els.audience.value || "all"); download(`${slug(v.title)}.ics`, ics([eventFor(v, slot)]), "text/calendar"); }
function downloadItinerary(rows) { const ev = rows.map(r => eventFor(r.venue, bestSlot(r.venue, pickStart(), pickEnd(), els.audience.value || "all"))); if (ev.length) download("openartlas-itinerary.ics", ics(ev), "text/calendar"); }
function bestSlot(v, start, end, a) { const f = getFree(v, start, end, a); if (f.hasFree) return f.occurrences[0]; const o = getOpen(v, start, end); if (o.firstOpen) return { date: o.firstOpen.date, start: o.firstOpen.hours[0][0], end: o.firstOpen.hours[0][1], label: "Open visit", scope: "visit" }; return { date: iso(start), start: "09:00", end: "10:00", label: "Check closure before travel", scope: "planning" }; }
function eventFor(v, s) { return { uid: `${v.id}-${s.date}-${s.start}@openartlas`, summary: `${v.title}: ${s.label || "Visit"}`, location: `${v.address || ""}, ${v.city}, ${v.country}`, description: `${s.scope || "visit"}. Transit: ${transitUrl(v)}. Source: ${(v.sourceLinks || [v.officialSite || ""])[0] || "openARTlas"}. Verify ticket rules before travel.`, url: v.officialSite || v.bookingUrl || transitUrl(v), start: s.date.replaceAll("-", "") + "T" + (s.start || "09:00").replace(":", "") + "00", end: s.date.replaceAll("-", "") + "T" + (s.end || "10:00").replace(":", "") + "00" }; }
function ics(ev) { const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//openARTlas Atlas//Culture Itinerary//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"]; for (const e of ev) { lines.push("BEGIN:VEVENT", `UID:${icsEsc(e.uid)}`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z")}`, `DTSTART:${e.start}`, `DTEND:${e.end}`, `SUMMARY:${icsEsc(e.summary)}`, `LOCATION:${icsEsc(e.location)}`, `DESCRIPTION:${icsEsc(e.description)}`); if (e.url) lines.push(`URL:${icsEsc(e.url)}`); lines.push("END:VEVENT"); } lines.push("END:VCALENDAR"); return lines.join("\r\n"); }
function download(name, content, type) { const blob = new Blob([content], { type }); const u = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(u); }


function allVenues() { return [...state.venues, ...state.liveVenues, ...state.externalVenues]; }

function normalizeCityCenter(c) {
  if (!c || !c.city || !c.country) return null;
  const lat = Number(c.lat), lon = Number(c.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { city: c.city, country: c.country, lat, lon, region: c.region || regionFor(c.country), radiusKm: Number(c.radiusKm || 22), limit: Number(c.limit || 240), aliases: c.aliases || [] };
}
function centerToGeoStub(c) { return { city: c.city, country: c.country, lat: c.lat, lon: c.lon, region: c.region, title: `${c.city} discovery center`, categories: [], eras: [] }; }
function blockedGuideName(value) {
  const n = norm(value || "");
  if (!n) return true;
  const blocked = new Set(["adolf hitler", "hitler", "joseph goebbels", "heinrich himmler", "hermann goring", "hermann goering", "reinhard heydrich", "adolf eichmann", "josef mengele", "rudolf hess", "albert speer", "martin bormann", "ernst rohm", "leni riefenstahl", "carl schmitt", "martin heidegger", "wernher von braun", "werner heisenberg", "richard wagner", "friedrich nietzsche", "joseph stalin", "stalin", "benito mussolini", "mussolini", "vladimir lenin", "lenin", "fidel castro", "che guevara", "mao zedong", "ho chi minh", "francisco franco", "slobodan milosevic"]);
  return blocked.has(n) || /\bhitler\b|\bnazi\b|goebbels|himmler|goring|goering|heydrich|eichmann|mengele|riefenstahl/.test(n);
}
function normalizeArtistGuides(guides) {
  return (guides || []).map(g => {
    const kind = guideKind(g);
    return { ...g, kind, group: guideGroup(kind), key: normKey(g.key || g.name), aliases: uniq([g.name, ...(g.aliases || [])].filter(Boolean).map(norm)), topVenues: (g.topVenues || []).map(x => ({ ...x, rank: Number(x.rank || 99) })) };
  }).filter(g => g.key && g.aliases.length && !blockedGuideName(g.name) && !(g.aliases || []).some(blockedGuideName));
}
function guideKind(g) {
  const k = normKey(g?.kind || g?.type || "");
  if (k) return k;
  const n = norm(g?.name || "");
  if (/shakespeare|austen|dickens|goethe|hugo|joyce|twain|dickinson|keats|shelley|byron|dante|homer|murasaki|lu xun|basho|warburg/.test(n)) return "writer";
  if (/einstein|curie|turing|darwin|galileo|newton|lovelace|nightingale|tesla|edison|faraday|pasteur|higgs|cern|welchman/.test(n)) return "scientist";
  if (/mozart|beethoven/.test(n)) return "composer";
  if (/confucius|buddha|socrates|plato|aristotle/.test(n)) return "philosopher";
  return "artist";
}
function guideGroup(kind) {
  if (["artist", "architect", "photographer", "designer"].includes(kind)) return "Artists";
  if (["writer", "poet", "literature"].includes(kind)) return "Writers and poets";
  if (["scientist", "inventor", "science"].includes(kind)) return "Scientists and inventors";
  if (["composer", "musician", "music"].includes(kind)) return "Composers";
  if (["philosopher"].includes(kind)) return "Thinkers";
  return "History";
}
function guideActionLabel(kind) {
  if (["artist", "architect", "photographer", "designer"].includes(kind)) return "collection";
  if (["writer", "poet", "literature"].includes(kind)) return "literature";
  if (["scientist", "inventor", "science"].includes(kind)) return "science";
  if (["composer", "musician", "music"].includes(kind)) return "music";
  return "history";
}
function parseTopN(raw) { const m = String(raw || "").match(/\b(?:top|best)\s*(\d{1,2})\b/i) || String(raw || "").match(/\b(\d{1,2})\s*(?:best|top|spots|places)\b/i); return m ? Math.max(1, Math.min(Number(m[1]), 25)) : 10; }
function detectArtistGuideKey(raw, filters = {}) {
  const parts = [raw, ...(filters.artist || [])].map(norm).join(" ");
  if (!parts.trim()) return "";
  for (const g of state.artistGuides) if (g.aliases.some(a => a && phraseHit(` ${parts} `, a))) return g.key;
  return "";
}
function artistGuideForParsed(p) { return state.artistGuides.find(g => g.key === p.artistGuideKey) || null; }
function artistBoostForVenue(v, guide) {
  if (!guide) return 0;
  const direct = (guide.topVenues || []).find(x => x.venueId === v.id || norm(x.title || "") === norm(v.title));
  if (direct) return Math.max(90, 420 - Number(direct.rank || 20) * 18);
  const blob = norm([...masterNames(v), ...(v.artists || []), ...(v.exhibitions || []).flatMap(e => e.artists || []), ...(v.spotlightWorks || []).map(w => w.artist || ""), workBlob(v)].join(" "));
  if (guide.aliases.some(a => blob.includes(a))) return 120;
  return 0;
}
function renderArtistChips() {
  if (!els.artistTrailChips) return;
  const priority = ["Pablo Picasso", "Paul Klee", "Claude Monet", "Rembrandt", "Hokusai", "Jane Austen", "William Shakespeare", "Albert Einstein", "Marie Curie", "Napoleon Bonaparte", "Winston Churchill", "Nikola Tesla"];
  const byName = new Map(state.artistGuides.map(g => [norm(g.name), g]));
  const quick = priority.map(n => byName.get(norm(n))).filter(Boolean);
  const groups = new Map();
  for (const g of state.artistGuides) {
    const group = g.group || guideGroup(g.kind);
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(g);
  }
  const quickHtml = quick.length ? `<div class="trail-quick"><span>Fast trails</span>${quick.map(g => `<button type="button" data-artist-query="top 10 ${esc(g.name)}">${esc(g.name)}</button>`).join("")}</div>` : "";
  const order = ["Artists", "Writers and poets", "Scientists and inventors", "Composers", "Thinkers", "History"];
  const groupHtml = order.filter(name => groups.has(name)).map(name => {
    const rows = groups.get(name).slice().sort((a,b) => String(a.name).localeCompare(String(b.name)));
    return `<details class="trail-group"><summary>${esc(name)} <span>${rows.length}</span></summary><div>${rows.map(g => `<button type="button" data-artist-query="top 10 ${esc(g.name)}">${esc(g.name)}</button>`).join("")}</div></details>`;
  }).join("");
  els.artistTrailChips.innerHTML = `${quickHtml}${groupHtml}`;
}
function renderArtistGuide(parsed, start, end, audienceValue) {
  if (!els.artistTrailPanel) return;
  const guide = artistGuideForParsed(parsed);
  if (!guide) {
    els.artistTrailPanel.classList.remove("active");
    els.artistTrailSummary.innerHTML = "Search <strong>top 10 Picasso</strong>, <strong>Einstein Bern</strong>, or open grouped trails.";
    els.artistTrailList.innerHTML = "";
    return;
  }
  els.artistTrailPanel.classList.add("active");
  const topN = parsed.topN || 10;
  const rows = (guide.topVenues || []).slice().sort((a,b) => a.rank - b.rank).slice(0, topN).map(item => {
    const v = findVenue(item.venueId);
    if (!v) return "";
    const open = getOpen(v, start, end);
    const free = getFree(v, start, end, audienceValue);
    const distKm = state.loc ? km(state.loc.lat, state.loc.lon, v.lat, v.lon) : null;
    const freeText = free.hasFree ? `Free ${formatOcc(free.occurrences[0])}` : "No free match in stay";
    const distText = distKm != null ? ` · ${dist(distKm)} away` : "";
    const must = (item.mustSee || []).slice(0, 2).join(", ");
    return `<article class="artist-mini" data-id="${esc(v.id)}"><strong>#${Number(item.rank)} ${esc(v.title)}</strong><span>${esc(v.city)}, ${esc(v.country)}${esc(distText)}</span><p>${esc(item.reason || v.summary || "Culture trail venue.")}</p><div class="badges"><span class="badge ${free.hasFree ? 'free' : ''}">${esc(freeText)}</span><span class="badge">${open.unknown ? 'Hours unverified' : open.anyOpen ? 'Open during stay' : 'Closed during stay'}</span>${must ? `<span class="badge">${esc(must)}</span>` : ""}</div><div class="card-actions mini-actions"><button data-detail="${esc(v.id)}">Details</button><button data-focus="${esc(v.id)}">Map</button><button class="ics" data-ics="${esc(v.id)}">ICS</button><a class="transit-link" href="${esc(transitUrl(v))}" target="_blank" rel="noopener">Transit</a>${v.officialSite && validUrl(v.officialSite) ? `<a href="${esc(v.officialSite)}" target="_blank" rel="noopener">Official</a>` : ""}</div></article>`;
  }).join("");
  els.artistTrailSummary.innerHTML = `<strong>${esc(guide.name)}</strong>. ${esc(guide.summary || "Artist trail ranking.")} Showing top ${topN}.`;
  els.artistTrailList.innerHTML = rows || `<div class="empty-state compact">No venue with verified route signals is loaded for this name yet. Try live trail or broaden the city.</div>`;
}
function maybeOfferLiveSearch(parsed) {
  if (!els.scaleStatus) return;
  const guide = artistGuideForParsed(parsed);
  if (guide) els.scaleStatus.textContent = `Trail mode: ${guide.name}. Showing loaded venues first. Live trail can add public collection records.`;
}
function scheduleOptionalScaleLoad() {
  try {
    if (localStorage.getItem("openartlas-auto-scale") === "1") setTimeout(() => loadGlobalMuseumIndex(true), 900);
  } catch (_) {}
}
async function loadGlobalMuseumIndex(auto = false) {
  if (state.museumIndexLoaded || state.museumIndexLoading) return;
  state.museumIndexLoading = true;
  if (els.loadMuseumIndex) els.loadMuseumIndex.disabled = true;
  if (els.scaleStatus) els.scaleStatus.textContent = "Loading the local atlas index first, then remote OSM if needed.";
  try {
    const addedLocal = await loadBundledAtlasIndex();
    if (addedLocal > 0) {
      state.museumIndexLoaded = true;
      state.museumIndexCount = state.externalVenues.length;
      try { if (!auto) localStorage.setItem("openartlas-auto-scale", "1"); } catch (_) {}
      buildControls();
      updateCoverage();
      runSearch();
      if (els.scaleStatus) els.scaleStatus.textContent = `Atlas mode loaded ${addedLocal.toLocaleString()} named venues. Cards show only loaded venue records, not city prompt cards.`;
      return;
    }
    if (els.scaleStatus) els.scaleStatus.textContent = "Bundled atlas not available. Loading remote OSM museum CSV index.";
    const url = "https://raw.githubusercontent.com/brannondorsey/osm-museums/master/data/all-museums.csv";
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const parsed = parseCsv(text);
    if (!parsed.length) throw new Error("empty CSV");
    const header = parsed[0].map(h => normKey(h));
    const rows = parsed.slice(1);
    const added = addExternalVenues(rows.map(row => csvMuseumToVenue(row, header, url)).filter(Boolean));
    state.museumIndexLoaded = true;
    state.museumIndexCount = state.externalVenues.length;
    try { if (!auto) localStorage.setItem("openartlas-auto-scale", "1"); } catch (_) {}
    buildControls();
    updateCoverage();
    runSearch();
    if (els.scaleStatus) els.scaleStatus.textContent = `Scale mode loaded ${added.toLocaleString()} extra named museum points from the remote OSM CSV index.`;
  } catch (err) {
    if (els.scaleStatus) els.scaleStatus.textContent = `Scale mode could not load the global index. Live nearby and city search still work. ${err.message || ""}`;
  } finally {
    state.museumIndexLoading = false;
    if (els.loadMuseumIndex) els.loadMuseumIndex.disabled = false;
  }
}

async function loadBundledAtlasIndex() {
  const inline = document.getElementById("openartlas-global-data");
  if (inline && inline.textContent && inline.textContent.trim()) {
    try {
      const raw = JSON.parse(inline.textContent);
      inline.textContent = "";
      const rows = Array.isArray(raw) ? raw : (raw.venues || []);
      if (rows.length) return addExternalVenues(rows);
    } catch (_) {}
  }
  const candidates = ["./public/data/global-index.json", "./data/global-index.json", "global-index.json"];
  for (const url of candidates) {
    try {
      const res = await fetch(url, { cache: "force-cache" });
      if (!res.ok) continue;
      const raw = await res.json();
      const rows = Array.isArray(raw) ? raw : (raw.venues || []);
      if (!rows.length) continue;
      return addExternalVenues(rows);
    } catch (_) {}
  }
  return 0;
}

function addExternalVenues(rows) {
  const known = new Set(allVenues().map(v => `${norm(v.title)}|${norm(v.city)}|${norm(v.country)}|${Number(v.lat).toFixed(3)}|${Number(v.lon).toFixed(3)}`));
  const added = [];
  for (const row of rows) {
    const v = normalizeVenue(row);
    if (!v) continue;
    const key = `${norm(v.title)}|${norm(v.city)}|${norm(v.country)}|${Number(v.lat).toFixed(3)}|${Number(v.lon).toFixed(3)}`;
    if (known.has(key)) continue;
    known.add(key);
    added.push(v);
  }
  state.externalVenues = added;
  return added.length;
}

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += ch;
    } else {
      if (ch === '"') q = true;
      else if (ch === ',') { row.push(cell); cell = ""; }
      else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (ch !== '\r') cell += ch;
    }
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim()));
}
function csvMuseumToVenue(row, header, source) {
  const get = name => row[header.indexOf(normKey(name))] || "";
  const title = get("name") || get("name:en") || get("int_name") || get("old_name");
  const city = get("city") || "Unknown city";
  const country = countryNormalize(get("country") || "Unknown country");
  const lat = Number(get("lat"));
  const lon = Number(get("long"));
  if (!title || !Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  const website = fixUrl(get("website"));
  const desc = get("description");
  const categories = inferMuseumCategories(`${title} ${desc}`);
  return {
    id: `osm-museum-index-${slug(`${title}-${city}-${country}-${lat}-${lon}`)}`,
    title,
    city,
    country,
    region: regionFor(country),
    address: `${city}, ${country}`,
    lat, lon,
    categories,
    eras: inferMuseumEras(`${title} ${desc}`),
    artists: [],
    aliases: [title, get("name:en"), get("int_name"), get("old_name")].filter(Boolean),
    prominence: museumProminence(title),
    confidence: 0.38,
    summary: desc || "Museum point imported from a global OpenStreetMap museum index. Verify current status, hours, tickets, and exhibitions before travel.",
    officialSite: website,
    bookingUrl: website,
    image: null,
    weeklyHours: {},
    hoursUnknown: true,
    closedDates: [],
    closureWindows: [],
    priceRules: [],
    exhibitions: [],
    spotlightWorks: [],
    sourceLinks: [source, website, `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${title} ${city} ${country}`)}`].filter(Boolean),
    tags: ["osm-museum-index", "scale-mode"]
  };
}
function inferMuseumCategories(text) {
  const s = norm(text); const out = new Set(["museum"]);
  if (/art|kunst|gallery|galerie|design|photo/.test(s)) out.add("art");
  if (/history|historic|heritage|castle|war|military|archaeolog/.test(s)) out.add("history");
  if (/science|technology|natural|nature|zoo|botanic|medical/.test(s)) out.add("science");
  if (/transport|rail|maritime|flight|aviation|ship|car/.test(s)) out.add("history");
  return [...out].slice(0, 4);
}
function inferMuseumEras(text) { const s = norm(text); const out = new Set(["modern"]); if (/ancient|archaeolog|roman|greek|medieval/.test(s)) out.add("ancient"); if (/contemporary|modern art|design/.test(s)) out.add("contemporary"); if (/war|historic|heritage|castle/.test(s)) out.add("history"); return [...out]; }
function museumProminence(title) { const s = norm(title); let p = 40; if (/national|royal|metropolitan|modern|contemporary|picasso|van gogh|louvre|british|guggenheim|tate|rijks|uffizi|smithsonian/.test(s)) p += 18; if (/museum|musee|museo|kunst/.test(s)) p += 6; return Math.min(82, p); }
function fixUrl(u) { const x = String(u || "").trim(); if (!x) return ""; if (/^https?:\/\//i.test(x)) return x; return `https://${x}`; }
function countryNormalize(c) { const x = String(c || "").trim(); const m = { "United States of America": "United States", "USA": "United States", "UK": "United Kingdom", "Korea, Republic of": "South Korea", "Korea, Democratic People's Republic of": "North Korea", "Macao": "Macao", "Viet Nam": "Vietnam", "Russian Federation": "Russia", "Czech Republic": "Czechia" }; return m[x] || x; }
async function liveCitySearch(auto = false) {
  if (state.cityLiveFetching) return 0;
  const center = currentCityCenter();
  if (!center) { if (els.scaleStatus) els.scaleStatus.textContent = "Pick a city or search a city name first, then run live city discovery."; return 0; }
  const key = `${center.city}|${center.country}|${center.radiusKm}`;
  if (state.cityLiveKeys.has(key)) { if (!auto && els.scaleStatus) els.scaleStatus.textContent = `Live city discovery is already loaded for ${center.city}.`; return 0; }
  state.cityLiveFetching = true;
  if (els.cityLiveButton) els.cityLiveButton.disabled = true;
  if (els.scaleStatus) els.scaleStatus.textContent = `Searching OpenStreetMap live around ${center.city}, ${center.country}.`;
  const r = Math.round(Math.max(3, Math.min(center.radiusKm || 22, 60)) * 1000);
  const q = `[out:json][timeout:28];(
node(around:${r},${center.lat},${center.lon})[tourism~"museum|gallery|attraction|theme_park|viewpoint|zoo|artwork"];
way(around:${r},${center.lat},${center.lon})[tourism~"museum|gallery|attraction|theme_park|viewpoint|zoo|artwork"];
relation(around:${r},${center.lat},${center.lon})[tourism~"museum|gallery|attraction|theme_park|viewpoint|zoo|artwork"];
node(around:${r},${center.lat},${center.lon})[historic];way(around:${r},${center.lat},${center.lon})[historic];relation(around:${r},${center.lat},${center.lon})[historic];
node(around:${r},${center.lat},${center.lon})[leisure~"park|garden|stadium"];
way(around:${r},${center.lat},${center.lon})[leisure~"park|garden|stadium"];
relation(around:${r},${center.lat},${center.lon})[leisure~"park|garden|stadium"];
node(around:${r},${center.lat},${center.lon})[amenity~"arts_centre|theatre|library|marketplace|place_of_worship|community_centre"];
way(around:${r},${center.lat},${center.lon})[amenity~"arts_centre|theatre|library|marketplace|place_of_worship|community_centre"];
relation(around:${r},${center.lat},${center.lon})[amenity~"arts_centre|theatre|library|marketplace|place_of_worship|community_centre"];
);out center tags ${Math.max(120, Math.min(Number(center.limit || 260), 700))};`;
  try {
    const res = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" }, body: new URLSearchParams({ data: q }) });
    if (!res.ok) throw new Error(`Overpass ${res.status}`);
    const json = await res.json();
    const rows = (json.elements || []).map(el => osmToVenue(el, center)).filter(Boolean).map(normalizeVenue).filter(Boolean);
    const knownIds = new Set(allVenues().map(v => v.id));
    const knownNames = new Set(allVenues().map(v => `${norm(v.title)}|${v.lat.toFixed(3)}|${v.lon.toFixed(3)}`));
    const added = rows.filter(v => { const k = `${norm(v.title)}|${v.lat.toFixed(3)}|${v.lon.toFixed(3)}`; if (knownIds.has(v.id) || knownNames.has(k)) return false; knownIds.add(v.id); knownNames.add(k); return true; });
    state.liveVenues.push(...added);
    state.cityLiveKeys.add(key);
    buildControls(); updateCoverage(); runSearch();
    if (els.scaleStatus) els.scaleStatus.textContent = added.length ? `Live city discovery added ${added.length} current OpenStreetMap places for ${center.city}.` : `No new OpenStreetMap places found for ${center.city}.`;
    return added.length;
  } catch (err) {
    if (els.scaleStatus) els.scaleStatus.textContent = `Live city discovery failed for ${center.city}. ${err.message || ""}`;
    return 0;
  } finally {
    state.cityLiveFetching = false;
    if (els.cityLiveButton) els.cityLiveButton.disabled = false;
  }
}
function currentCityCenter() {
  const selected = els.city?.value || "";
  let label = "";
  if (selected && selected !== "__nearby" && !selected.startsWith("region:")) label = selected;
  const parsed = parseQuery(els.query?.value || "");
  if (!label && parsed.detectedGeo?.cities?.length) label = parsed.detectedGeo.cities[0];
  if (label) {
    const [city, ...rest] = label.split(",");
    const country = rest.join(",").trim();
    const found = state.cityCenters.find(c => norm(c.city) === norm(city) && (!country || norm(c.country) === norm(country))) || state.cityCenters.find(c => norm(`${c.city}, ${c.country}`) === norm(label));
    if (found) return found;
  }
  if (state.loc && state.cityCenters.length) return state.cityCenters.slice().sort((a,b) => km(state.loc.lat,state.loc.lon,a.lat,a.lon) - km(state.loc.lat,state.loc.lon,b.lat,b.lon))[0];
  return null;
}
async function liveArtistSearch(auto = false) {
  const parsed = parseQuery(els.query?.value || "");
  const guide = artistGuideForParsed(parsed);
  if (!guide) { if (els.scaleStatus) els.scaleStatus.textContent = "Search a name first, for example top 10 Picasso, Einstein, or Shakespeare."; return 0; }
  if (!guide.wikidataId) { if (els.scaleStatus) els.scaleStatus.textContent = `${guide.name} has no Wikidata ID in this build.`; return 0; }
  if (state.artistLiveLoading) return 0;
  state.artistLiveLoading = true;
  if (els.artistLiveButton) els.artistLiveButton.disabled = true;
  if (els.scaleStatus) els.scaleStatus.textContent = `Querying Wikidata collection records for ${guide.name}.`;
  const query = `SELECT ?work ?workLabel ?collection ?collectionLabel ?coord ?image WHERE { ?work wdt:P170 wd:${guide.wikidataId}; wdt:P195 ?collection. OPTIONAL { ?collection wdt:P625 ?coord. } OPTIONAL { ?work wdt:P18 ?image. } SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } } LIMIT 350`;
  try {
    const res = await fetch("https://query.wikidata.org/sparql?" + new URLSearchParams({ query, format: "json" }), { headers: { "Accept": "application/sparql-results+json" } });
    if (!res.ok) throw new Error(`Wikidata ${res.status}`);
    const json = await res.json();
    const groups = new Map();
    for (const b of json.results?.bindings || []) {
      const name = b.collectionLabel?.value; if (!name) continue;
      const coord = b.coord?.value || "";
      const m = coord.match(/Point\(([-0-9.]+) ([-0-9.]+)\)/);
      if (!m) continue;
      const lon = Number(m[1]), lat = Number(m[2]);
      const key = norm(name);
      const g = groups.get(key) || { title: name, lat, lon, works: [], url: b.collection?.value || "" };
      g.works.push(b.workLabel?.value || "Work by " + guide.name);
      groups.set(key, g);
    }
    const known = new Set(allVenues().map(v => `${norm(v.title)}|${v.lat.toFixed(3)}|${v.lon.toFixed(3)}`));
    const added = [...groups.values()].map((g, idx) => ({
      id: `wikidata-artist-${guide.key}-${slug(g.title)}`,
      title: g.title,
      city: nearestCityName(g.lat, g.lon).city,
      country: nearestCityName(g.lat, g.lon).country,
      region: nearestCityName(g.lat, g.lon).region,
      address: `${nearestCityName(g.lat, g.lon).city}, ${nearestCityName(g.lat, g.lon).country}`,
      lat: g.lat, lon: g.lon,
      categories: ["museum", "art"], eras: ["modern"], artists: [guide.name], aliases: [g.title, guide.name],
      prominence: Math.min(92, 54 + g.works.length * 3), confidence: 0.52,
      summary: `${g.title} appears in Wikidata collection records for ${guide.name}. Verify display status before travel because collection ownership does not guarantee the work is on view.`,
      officialSite: "", bookingUrl: "", image: null, weeklyHours: {}, hoursUnknown: true, closedDates: [], closureWindows: [], priceRules: [], exhibitions: [],
      spotlightWorks: g.works.slice(0, 4).map(w => ({ title: w, artist: guide.name, valueNote: "Wikidata collection record. Verify on-view status.", source: g.url })),
      sourceLinks: [g.url, `https://www.wikidata.org/wiki/${guide.wikidataId}`].filter(Boolean), tags: ["wikidata-artist", "artist-trail"]
    })).filter(v => { const k = `${norm(v.title)}|${v.lat.toFixed(3)}|${v.lon.toFixed(3)}`; if (known.has(k)) return false; known.add(k); return true; }).map(normalizeVenue).filter(Boolean);
    state.liveVenues.push(...added);
    buildControls(); updateCoverage(); runSearch();
    if (els.scaleStatus) els.scaleStatus.textContent = `Live trail added ${added.length} public collection venues for ${guide.name}. Verify on-view status before travel.`;
    return added.length;
  } catch (err) {
    if (els.scaleStatus) els.scaleStatus.textContent = `Live trail failed. Curated guide still works. ${err.message || ""}`;
    return 0;
  } finally {
    state.artistLiveLoading = false;
    if (els.artistLiveButton) els.artistLiveButton.disabled = false;
  }
}
function nearestCityName(lat, lon) {
  const c = state.cityCenters.length ? state.cityCenters.slice().sort((a,b) => km(lat,lon,a.lat,a.lon) - km(lat,lon,b.lat,b.lon))[0] : null;
  return c || { city: "Collection city", country: "Unknown country", region: "west" };
}

function updateCoverage() {
  const all = allVenues().filter(v => !isDiscoveryLayer(v));
  const cities = uniq([...all.map(v => `${v.city}, ${v.country}`), ...state.cityCenters.map(c => `${c.city}, ${c.country}`)]).length;
  const countries = uniq([...all.map(v => v.country), ...state.cityCenters.map(c => c.country)]).length;
  const free = all.filter(v => (v.priceRules || []).some(freeRule)).length;
  const works = all.filter(v => (v.masterWorks || []).length).length;
  const secondary = all.filter(isSecondaryVenue).length;
  const hours = all.filter(v => !v.hoursUnknown && Object.keys(v.weeklyHours || {}).length).length;
  const imageReady = all.filter(v => venueHeroImage(v, { fallback: false }).url || firstWorkImage(v)).length;
  const galleries = all.filter(v => (v.categories || []).includes("gallery")).length;
  const available = Math.max(state.fullAtlasCount || 0, all.length);
  const availableText = available > all.length ? ` ${available.toLocaleString()} named venues are available after full atlas load.` : "";
  if (els.coverageText) els.coverageText.textContent = `${all.length.toLocaleString()} named venues across ${cities.toLocaleString()} cities and ${countries.toLocaleString()} countries.${availableText} ${free.toLocaleString()} have free-window rules, ${hours.toLocaleString()} have imported hours, ${galleries.toLocaleString()} are galleries, ${secondary.toLocaleString()} are secondary venues, ${imageReady.toLocaleString()} have image candidates, and ${works.toLocaleString()} carry artwork shelves.`;
  if (els.refreshStats) updateRefreshStats();
  if (els.scaleStatus && !state.museumIndexLoaded && !state.museumIndexLoading) els.scaleStatus.textContent = `Loaded ${all.length.toLocaleString()} named venues. Full atlas adds ${Math.max(0, available - all.length).toLocaleString()} more named records.`;
}

function normalizeExternalRatings(input) {
  const rows = input?.ratings || input?.venues || input || {};
  const out = {};
  if (Array.isArray(rows)) {
    for (const r of rows) {
      const id = String(r.id || r.venueId || "").trim();
      const rating = Number(r.rating || r.score || r.average);
      const count = Number(r.count || r.reviews || r.votes || 0);
      if (id && Number.isFinite(rating) && rating > 0) out[id] = { rating: Math.max(0, Math.min(5, rating)), count: Number.isFinite(count) ? count : 0, source: r.source || "openARTlas score", sourceUrl: r.sourceUrl || r.url || "", updatedAt: r.updatedAt || input?.updatedAt || "" };
    }
  } else if (rows && typeof rows === "object") {
    for (const [id, r] of Object.entries(rows)) {
      const rating = Number(r?.rating || r?.score || r?.average || r);
      const count = Number(r?.count || r?.reviews || r?.votes || 0);
      if (id && Number.isFinite(rating) && rating > 0) out[id] = { rating: Math.max(0, Math.min(5, rating)), count: Number.isFinite(count) ? count : 0, source: r?.source || input?.source || "openARTlas score", sourceUrl: r?.sourceUrl || r?.url || "", updatedAt: r?.updatedAt || input?.updatedAt || "" };
    }
  }
  return out;
}
function externalRatingFor(v) {
  if (!v) return null;
  const keys = [v.id, normKey(`${v.title}-${v.city}-${v.country}`), normKey(`${v.title}-${v.city}`)];
  for (const k of keys) if (state.externalRatings?.[k]) return state.externalRatings[k];
  return null;
}
function serverRatingFor(v) {
  if (!v) return null;
  return state.serverRatings?.[v.id] || null;
}
function publicRatingFor(v) {
  const server = serverRatingFor(v);
  if (server && Number(server.rating) > 0) return server;
  const launch = externalRatingFor(v);
  if (launch && Number(launch.rating) > 0) return { ...launch, launch: true };
  return null;
}
function userRatingFor(id) {
  if (!id) return 0;
  return Number(state.userRatings?.[id] || 0);
}
function mergeRatingResponse(id, data) {
  if (!id || !data || data.ok === false) return;
  const aggregate = data.aggregate || data.rating || data;
  const rating = Number(aggregate.rating || aggregate.average || aggregate.score || 0);
  const count = Number(aggregate.count || aggregate.votes || aggregate.ratings || 0);
  if (Number.isFinite(rating) && rating > 0) state.serverRatings[id] = { rating: Math.max(0, Math.min(5, rating)), count: Number.isFinite(count) ? count : 0, updatedAt: data.updatedAt || aggregate.updatedAt || "" };
  const user = Number(data.userRating || data.user?.rating || 0);
  if (Number.isFinite(user) && user > 0) state.userRatings[id] = Math.max(1, Math.min(5, Math.round(user)));
}
async function refreshRatingFor(id) {
  if (!id || !ratingEndpoint()) return null;
  const res = await fetch(`${ratingEndpoint()}?venueId=${encodeURIComponent(id)}`, { headers: { "Accept": "application/json" }, cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  mergeRatingResponse(id, data);
  updateRatingViews(id);
  return data;
}
async function rateVenue(id, value) {
  if (!id || !Number.isFinite(value)) return;
  const val = Math.max(1, Math.min(5, Math.round(value)));
  state.ratingSubmitBusy.add(id);
  setRatingStatus(id, "Saving on server.");
  updateRatingViews(id);
  try {
    const res = await fetch(ratingEndpoint(), { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ venueId: id, rating: val, version: RATING_CLIENT_VERSION }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) throw new Error(data.error || `HTTP ${res.status}`);
    mergeRatingResponse(id, data);
    setRatingStatus(id, "Saved on server.");
  } catch (err) {
    setRatingStatus(id, "Rating server is not connected yet.");
  } finally {
    state.ratingSubmitBusy.delete(id);
    updateRatingViews(id);
  }
}
function ratingMarkup(v, mode = "card") {
  const user = userRatingFor(v.id);
  const pub = publicRatingFor(v);
  const busy = state.ratingSubmitBusy.has(v.id);
  const scoreText = pub ? `<span class="external-rating">openARTlas score ${Number(pub.rating).toFixed(1)}${pub.count ? ` · ${Number(pub.count).toLocaleString()} ratings` : ""}</span>` : `<span class="external-rating empty">No score yet</span>`;
  return `<div class="rating-row ${mode === "detail" ? "rating-detail" : ""}" data-rating-row="${esc(v.id)}"><span>Your rating</span><div class="star-rating ${busy ? "is-saving" : ""}" role="group" aria-label="Rate ${esc(v.title)}">${ratingStars(v.id, user)}</div>${scoreText}<em class="rating-status" data-rating-status="${esc(v.id)}"></em></div>`;
}
function ratingStars(id, value) {
  const busy = state.ratingSubmitBusy.has(id);
  return [1,2,3,4,5].map(n => `<button type="button" class="star-button ${n <= value ? "on" : ""}" data-rate="${esc(id)}" data-value="${n}" aria-label="Rate ${n} out of 5" ${busy ? "disabled" : ""}>★</button>`).join("");
}
function setRatingStatus(id, text) {
  document.querySelectorAll(`[data-rating-status="${cssEscape(id)}"]`).forEach(node => { node.textContent = text || ""; });
}
function updateRatingViews(id) {
  const value = userRatingFor(id);
  document.querySelectorAll(`[data-rating-row="${cssEscape(id)}"] .star-rating`).forEach(node => { node.classList.toggle("is-saving", state.ratingSubmitBusy.has(id)); node.innerHTML = ratingStars(id, value); });
}
function updateRefreshStats() {
  const meta = state.refreshMeta || buildRefreshMeta({ venues: allVenues(), updatedAt: state.dataUpdatedAt });
  const counts = meta.counts || {};
  const generatedAt = meta.generatedAt || meta.updatedAt || state.dataUpdatedAt || "";
  const sourceRun = meta.sourceRun || "launch build";
  const summary = [];
  if (generatedAt) summary.push(`Generated ${formatRefreshStamp(generatedAt)}`);
  summary.push(`${Number(counts.venues || allVenues().length || 0).toLocaleString()} venues`);
  if (counts.cities) summary.push(`${Number(counts.cities).toLocaleString()} cities`);
  if (counts.countries) summary.push(`${Number(counts.countries).toLocaleString()} countries`);
  const detail = [];
  if (counts.images) detail.push(`${Number(counts.images).toLocaleString()} image-ready`);
  if (counts.hours) detail.push(`${Number(counts.hours).toLocaleString()} with hours`);
  if (counts.prices) detail.push(`${Number(counts.prices).toLocaleString()} with price/free rules`);
  if (counts.galleries) detail.push(`${Number(counts.galleries).toLocaleString()} galleries`);
  if (counts.artworkShelves) detail.push(`${Number(counts.artworkShelves).toLocaleString()} artwork shelves`);
  if (counts.cultureGuides) detail.push(`${Number(counts.cultureGuides).toLocaleString()} culture guides`);
  if (counts.launchRatings) detail.push(`${Number(counts.launchRatings).toLocaleString()} launch rating rows`);
  if (meta.commit) detail.push(`commit ${String(meta.commit).slice(0, 7)}`);
  const summaryText = `${summary.join(" · ")}.`;
  const detailText = `${detail.join(" · ")}. Source run: ${sourceRun}.`;
  if (els.refreshStats) els.refreshStats.textContent = `${summaryText} ${detailText}`;
  if (els.refreshStatsText) els.refreshStatsText.textContent = summaryText;
  if (els.refreshStatsDetail) els.refreshStatsDetail.textContent = detailText;
}

function formatRefreshStamp(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZoneName: "short" }).format(d);
}

function refreshStatsMarkup(metrics) {
  const meta = state.dataMeta || {};
  const cov = meta.coverage || {};
  const imageRun = meta.imageEnrichment || {};
  const updated = meta.updatedAt ? new Date(meta.updatedAt) : null;
  const updatedText = updated && !Number.isNaN(updated.getTime()) ? updated.toLocaleString(undefined, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "not listed";
  const items = [
    `Data ${esc(updatedText)}`,
    `Version ${esc(meta.version || "launch")}`,
    `${metrics.all.length.toLocaleString()} venues`,
    `${metrics.countries.toLocaleString()} countries`,
    `${metrics.cities.toLocaleString()} cities`,
    `${metrics.free.toLocaleString()} free-window rules`,
    `${metrics.hours.toLocaleString()} hours imported`,
    `${metrics.galleries.toLocaleString()} galleries`,
    `${metrics.imageReady.toLocaleString()} image candidates`,
    `${metrics.works.toLocaleString()} artwork shelves`,
    `${Number(cov.artistGuides || 0).toLocaleString()} culture guides`
  ];
  if (imageRun.updatedAt) items.push(`Image run ${new Date(imageRun.updatedAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}`);
  if (imageRun.checked) items.push(`${Number(imageRun.checked).toLocaleString()} image checks`);
  return items.map(x => `<span>${x}</span>`).join("");
}

function pickStart() { const a = parseDate(els.startDate.value) || new Date(); const b = parseDate(els.endDate.value) || a; return a <= b ? a : b; }
function pickEnd() { const a = parseDate(els.startDate.value) || new Date(); const b = parseDate(els.endDate.value) || a; return a <= b ? b : a; }
function activeEx(v, s, e) { return (v.exhibitions || []).filter(x => overlap(parseDate(x.start), parseDate(x.end), s, e)); }
function formatOcc(o, long = false) { if (!o) return "none"; const d = parseDate(o.date); return `${long ? DAYS[d.getDay()] + ", " : ""}${fmt(d)} ${o.start || ""}${o.end ? " to " + o.end : ""}`; }
function dateRange(a, b) { const x = parseDate(a); const y = parseDate(b); return x && y ? `${fmt(x)} to ${fmt(y)}` : "Dates not listed"; }
function firstTime(v, d) { return ((v.weeklyHours || {})[String(d.getDay())] || [])[0]?.[0]; }
function lastTime(v, d) { const h = ((v.weeklyHours || {})[String(d.getDay())] || []); return h[h.length - 1]?.[1]; }
function dedupe(items) { const seen = new Set(); return items.filter(i => { const k = `${i.date}-${i.start}-${i.end}-${i.label}`; if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`)); }
function daysBetween(a, b) { const out = []; let d = parseDate(iso(a)); const end = parseDate(iso(b)); while (d <= end && out.length < 370) { out.push(new Date(d)); d = addDays(d, 1); } return out; }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function parseDate(v) { if (!v) return null; if (v instanceof Date) return new Date(v.getFullYear(), v.getMonth(), v.getDate()); const p = String(v).slice(0, 10).split("-").map(Number); return p.length === 3 && !p.some(Number.isNaN) ? new Date(p[0], p[1] - 1, p[2]) : null; }
function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function inRange(d, a, b) { if (!a || !b) return false; const x = parseDate(iso(d)); return x >= a && x <= b; }
function overlap(a, b, c, d) { return Boolean(a && b && c && d && a <= d && c <= b); }
function parseInlineRadius(raw) { const m = String(raw || "").toLowerCase().match(/\b(\d+(?:\.\d+)?)\s*(km|kilometers?|mi|miles?|m|meters?|metres?)\b/); return m ? parseRadius(`${m[1]}${m[2]}`) : null; }
function parseRadius(v) { if (!v) return null; const raw = String(v).toLowerCase().trim(); const n = Number(raw.replace(/kilometers?|km|miles?|mi|meters?|metres?|m/g, "").trim()); if (!Number.isFinite(n) || n <= 0) return null; if (/mi|mile/.test(raw)) return n * 1.60934; if (/meter|metre|\bm\b/.test(raw)) return n / 1000; return n; }
function norm(v) { return String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9:$\s-]/g, " ").replace(/\s+/g, " ").trim(); }
function normKey(v) { return norm(v).replace(/\s+/g, "-"); }
function normCat(c) { const x = normKey(c); return CAT_ALIAS[x] || x; }
function uniq(a) { return [...new Set((a || []).filter(x => x !== null && x !== undefined && x !== ""))]; }
function truthy(v) { return ["yes", "true", "1", "free", "open", "y", "on", "near", "nearby"].includes(norm(v)); }
function falsy(v) { return ["no", "false", "0", "closed", "paid", "n", "off"].includes(norm(v)); }
function prefix(h, n) { return n.length >= 3 && h.split(" ").some(w => w.length >= 3 && (w.startsWith(n) || n.startsWith(w))); }
function fuzzy(h, n) { if (n.length < 5) return false; const limit = n.length < 8 ? 1 : 2; for (const w of h.split(/\s+/)) { if (Math.abs(w.length - n.length) > limit) continue; if (editDistance(w, n) <= limit) return true; } return false; }
function editDistance(a, b) { const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)); for (let i = 0; i <= m; i++) dp[i][0] = i; for (let j = 0; j <= n; j++) dp[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return dp[m][n]; }
function catLabel(c) { return CAT[c]?.[0] || title(c); }
function catColor(c) { return CAT[c]?.[1] || "#2454ff"; }

function categoryIcon(key) {
  const k = normKey(key || "art");
  const group = k === "unesco" ? "unesco" : k === "nature" ? "green" : k === "free-event" ? "events" : k === "opera" ? "opera" : k === "church" ? "church" : k === "concert-hall" ? "concert-hall" : (facetKeyForVenue({ categories: [k] }) || k);
  const paths = {
    art: '<path d="M4 14c0-5.2 3.9-9 8.6-9 4 0 7.4 2.8 7.4 6.5 0 2.1-1.2 3.1-2.8 3.1h-1.4c-.8 0-1.2.5-1.2 1.1 0 .7.5 1.1.5 1.8 0 1.5-1.5 2.5-3.6 2.5C7.2 20 4 17.5 4 14Z"/><circle cx="8.2" cy="11.2" r="1"/><circle cx="11.2" cy="8.8" r="1"/><circle cx="15" cy="9.6" r="1"/><circle cx="17" cy="12.2" r="1"/>',
    gallery: '<path d="M4 5.5h16v13H4z"/><path d="M7 15l3.2-4 2.3 2.7 1.5-1.8 3 3.1"/><circle cx="15.5" cy="9" r="1.1"/>',
    history: '<path d="M5 19h14M6 16h12M8 16V9m4 7V9m4 7V9M5.5 8h13L12 4.5 5.5 8Z"/>',
    green: '<path d="M19 5c-6.6.4-11.5 3.6-12 10.2C10.7 15.3 16.4 12.1 19 5Z"/><path d="M7 15c-1.2 1.1-2 2.5-2.5 4"/>',
    sacred: '<path d="M12 4l6 5v10H6V9l6-5Z"/><path d="M9 19v-5a3 3 0 0 1 6 0v5"/>',
    family: '<circle cx="9" cy="8" r="2"/><circle cx="15" cy="8" r="2"/><path d="M5.5 19c.4-3.1 2-5 3.5-5s3.1 1.9 3.5 5M11.5 19c.4-3.1 2-5 3.5-5s3.1 1.9 3.5 5"/>',
    stadium: '<path d="M5 8c4.8-2.2 9.2-2.2 14 0v8c-4.8 2.2-9.2 2.2-14 0V8Z"/><path d="M8 10c2.7-1 5.3-1 8 0v4c-2.7 1-5.3 1-8 0v-4Z"/>',
    library: '<path d="M5 5h6v14H5zM13 5h6v14h-6z"/><path d="M8 8h1M16 8h1M8 11h1M16 11h1"/>',
    market: '<path d="M5 9h14l-1.2-4H6.2L5 9Z"/><path d="M6 9v10h12V9M9 19v-5h6v5"/>',
    science: '<path d="M9 4h6M10 4v5l-4 7a3 3 0 0 0 2.6 4h6.8A3 3 0 0 0 18 16l-4-7V4"/><path d="M8 15h8"/>',
    unesco: '<path d="M12 3.8l2.3 4.7 5.2.8-3.8 3.7.9 5.2-4.6-2.4-4.6 2.4.9-5.2-3.8-3.7 5.2-.8L12 3.8Z"/><path d="M8 20h8"/>',
    events: '<path d="M6 5h12v14H6z"/><path d="M8 9h8M8 13h5"/><path d="M16 16l2 2 3-4"/>',
    opera: '<path d="M5 17c2.2 2 5.1 2.5 7 0 1.9 2.5 4.8 2 7 0V6c-2.2 1-5 1-7 0-2 1-4.8 1-7 0v11Z"/><path d="M8 10h.1M16 10h.1M9 14c2 1 4 1 6 0"/>',
    church: '<path d="M12 4v4M10 6h4"/><path d="M6 20V10l6-4 6 4v10"/><path d="M10 20v-5a2 2 0 0 1 4 0v5"/>',
    "concert-hall": '<path d="M9 18V6l9-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="16" cy="16" r="2"/>'
  };
  const path = paths[group] || paths.art;
  return `<svg class="cat-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}
function countryFlag(country) {
  const codeMap = { Switzerland:"CH", France:"FR", Germany:"DE", Italy:"IT", Spain:"ES", Austria:"AT", Netherlands:"NL", Belgium:"BE", "United Kingdom":"GB", Ireland:"IE", Denmark:"DK", Sweden:"SE", Norway:"NO", Finland:"FI", Poland:"PL", Czechia:"CZ", Greece:"GR", Portugal:"PT", "United States":"US", USA:"US", Canada:"CA", Mexico:"MX", Japan:"JP", China:"CN", "Hong Kong":"HK", Singapore:"SG", Australia:"AU", "New Zealand":"NZ", India:"IN", Thailand:"TH", Vietnam:"VN", Malaysia:"MY", Indonesia:"ID", Cambodia:"KH", Taiwan:"TW", "South Korea":"KR" };
  const code = codeMap[countryNormalize(country || "") || country] || "";
  if (!/^[A-Z]{2}$/.test(code)) return "";
  return [...code].map(ch => String.fromCodePoint(127397 + ch.charCodeAt(0))).join("");
}

function eraColor(e) { const m = { ancient: "#b8512a", classical: "#9a4b22", medieval: "#5b6b2f", renaissance: "#2454ff", baroque: "#7b3ff2", impressionism: "#c71f7e", "post-impressionism": "#c71f7e", modern: "#008c7a", contemporary: "#e56a00", science: "#008c7a", islamic: "#7b3ff2", asian: "#8c4bff", "asian-art": "#8c4bff", public: "#3d8c40", historic: "#b8512a", edo: "#9a4b22", colonial: "#6e6259" }; return m[e] || "#6e6259"; }
function primary(v) { const c = v.categories || []; return catColor(c.includes("unesco") ? "unesco" : c.includes("theme-park") ? "theme-park" : c.includes("stadium") ? "stadium" : c.includes("art") || c.includes("gallery") ? "art" : c.includes("history") || c.includes("archaeology") ? "history" : c.includes("science") || c.includes("natural-history") ? "science" : c.includes("park") || c.includes("garden") || c.includes("public-space") ? "park" : c[0] || "art"); }
function facetChip(k) { const f = CAT_FACETS[k] || { label: title(k), color: "#2454ff" }; return `<button type="button" class="chip active" data-facet="${esc(k)}" style="--chip-color:${f.color}">${categoryIcon(k)}${esc(f.label)}</button>`; }
function chip(v, l, c, t) { return `<button type="button" class="chip active" data-type="${t}" data-value="${esc(v)}" style="--chip-color:${c}">${esc(l)}</button>`; }
function title(v) { return String(v || "").split("-").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" "); }
function fmt(d) { return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(d); }
function dist(k) { if (k == null || !Number.isFinite(k)) return ""; return k < 1 ? `${Math.round(k * 1000)} m` : k < 10 ? `${k.toFixed(1)} km` : `${Math.round(k)} km`; }
function nearBoost(d) { return d <= 1 ? 90 : d <= 3 ? 78 : d <= 10 ? 58 : d <= 25 ? 38 : d <= 50 ? 20 : Math.max(0, 16 - Math.log(d)); }
function km(a, b, c, d) { const R = 6371; const x = (c - a) * Math.PI / 180; const y = (d - b) * Math.PI / 180; const la = a * Math.PI / 180; const lc = c * Math.PI / 180; const h = Math.sin(x / 2) ** 2 + Math.cos(la) * Math.cos(lc) * Math.sin(y / 2) ** 2; return 2 * R * Math.asin(Math.min(1, Math.sqrt(h))); }
function regionFor(c) { const country = countryNormalize ? countryNormalize(c) : c; const europe = new Set(["Austria", "Belgium", "Croatia", "Czechia", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Netherlands", "Norway", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "United Kingdom", "Vatican City", "Iceland", "Malta"]); const na = new Set(["Canada", "Mexico", "United States", "USA"]); const apac = new Set(["Cambodia", "China", "Hong Kong", "India", "Indonesia", "Japan", "Macao", "Macau", "Malaysia", "Philippines", "Singapore", "South Korea", "Taiwan", "Thailand", "Vietnam", "New Caledonia"]); const anz = new Set(["Australia", "New Zealand"]); if (europe.has(country)) return "europe"; if (na.has(country)) return "north-america"; if (apac.has(country)) return "apac"; if (anz.has(country)) return "anz"; return "west"; }
function defaultHours() { return { 0: [["10:00", "17:00"]], 1: [["10:00", "17:00"]], 2: [["10:00", "17:00"]], 3: [["10:00", "17:00"]], 4: [["10:00", "17:00"]], 5: [["10:00", "17:00"]], 6: [["10:00", "17:00"]] }; }
function alwaysHours() { return { 0: [["00:00", "23:59"]], 1: [["00:00", "23:59"]], 2: [["00:00", "23:59"]], 3: [["00:00", "23:59"]], 4: [["00:00", "23:59"]], 5: [["00:00", "23:59"]], 6: [["00:00", "23:59"]] }; }
function slug(v) { return norm(v).replace(/\s+/g, "-").slice(0, 96) || "openartlas"; }
function esc(v) { return String(v || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function icsEsc(v) { return String(v || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;"); }
function mapSearchUrl(v) { const q = Number.isFinite(v.lat) && Number.isFinite(v.lon) ? `${v.lat},${v.lon}` : `${v.title} ${v.city} ${v.country}`; return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`; }
function transitUrl(v) {
  const dest = Number.isFinite(v.lat) && Number.isFinite(v.lon) ? `${v.lat},${v.lon}` : `${v.title} ${v.city} ${v.country}`;
  const params = new URLSearchParams({ api: "1", destination: dest, travelmode: "transit" });
  if (state.loc && Number.isFinite(state.loc.lat) && Number.isFinite(state.loc.lon)) params.set("origin", `${state.loc.lat},${state.loc.lon}`);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
function directions(v) { return transitUrl(v) || mapSearchUrl(v); }


function defaultPrivacyConsent() { return { seen: false, ads: false, updatedAt: "" }; }
function readPrivacyConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_COOKIE) || decodeURIComponent(getCookie(CONSENT_COOKIE) || "");
    if (!raw) return defaultPrivacyConsent();
    return { ...defaultPrivacyConsent(), ...JSON.parse(raw) };
  } catch (_) { return defaultPrivacyConsent(); }
}
function setPrivacyConsent(next, close = true) {
  const consent = { ...readPrivacyConsent(), ...next, updatedAt: new Date().toISOString() };
  const raw = JSON.stringify(consent);
  try { localStorage.setItem(CONSENT_COOKIE, raw); } catch (_) {}
  setCookie(CONSENT_COOKIE, raw, 180);
  renderAds();
  if (close) hidePrivacyDock();
}
function initPrivacyControls() {
  const consent = readPrivacyConsent();
  if (!consent.seen) setTimeout(showPrivacyDock, 900);
  renderAds();
}
function showPrivacyDock() {
  if (!els.privacyDock) return;
  if ((els.locationGate && !els.locationGate.hidden) || (els.locationPrompt && !els.locationPrompt.hidden && !state.loc)) { setTimeout(showPrivacyDock, 1200); return; }
  els.privacyDock.hidden = false;
}
function hidePrivacyDock() {
  if (!els.privacyDock) return;
  els.privacyDock.hidden = true;
}
async function renderAds() {
  const slot = els.heroAdSlot;
  if (!slot) return;
  const consent = readPrivacyConsent();
  const mail = "mailto:torsten.sauter@icloud.com?subject=openARTlas%20advertising%20slot";
  slot.classList.toggle("ad-consent-needed", !consent.ads);
  slot.classList.toggle("ad-live", Boolean(consent.ads));
  const cmpReady = Boolean(window.OPENARTLAS_GOOGLE_CMP_READY);
  const client = window.OPENARTLAS_ADSENSE_CLIENT || "";
  const adSlot = window.OPENARTLAS_ADSENSE_HERO_SLOT || "";
  if (consent.ads && cmpReady && client && adSlot) {
    slot.innerHTML = `<span>Sponsored</span><strong>Culture partner</strong><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(client)}" data-ad-slot="${esc(adSlot)}" data-ad-format="auto" data-full-width-responsive="true"></ins><div class="ad-actions"><a href="${mail}">Sponsor inquiry</a><button id="privacySettingsInline" type="button">Privacy</button></div>`;
    loadGoogleAds(client);
  } else if (consent.ads) {
    const direct = await activeDirectAd();
    if (direct) {
      slot.innerHTML = `<span>${esc(direct.label || "Sponsored")}</span><strong>${esc(direct.headline || "Culture partner")}</strong><p>${esc(direct.copy || "Paid sponsor placement.")}</p><div class="ad-actions"><a href="${esc(direct.url || mail)}" target="_blank" rel="noopener sponsored">Open</a><a href="./advertise.html">Advertise</a><button id="privacySettingsInline" type="button">Privacy</button></div>`;
    } else {
      slot.innerHTML = `<span>Sponsored window</span><strong>Available for a culture partner</strong><p>Direct sold, image safe, consent safe. Ideal for museums, city passes, rail, hotels, and cultural travel.</p><div class="ad-actions"><a href="${mail}">Book this slot</a><a href="./advertise.html">Advertise</a><button id="privacySettingsInline" type="button">Privacy</button></div>`;
    }
  } else {
    slot.innerHTML = `<span>Available</span><strong>Advertise on openARTlas</strong><p>Central responsive slot. Third party ad code stays off until consent and CMP configuration are active.</p><div class="ad-actions"><a href="${mail}">Book this slot</a><a href="./advertise.html">Advertise</a><button id="privacySettingsInline" type="button">Privacy</button></div>`;
  }
  document.getElementById("privacySettingsInline")?.addEventListener("click", showPrivacyDock);
}
let directAdCache = null;
async function activeDirectAd() {
  if (directAdCache === null) {
    try {
      const r = await fetch("./public/data/ads.direct.json", { cache: "no-store" });
      directAdCache = r.ok ? await r.json() : {};
    } catch (_) { directAdCache = {}; }
  }
  const items = directAdCache?.placements?.hero || [];
  const now = new Date().toISOString().slice(0, 10);
  return items.find(x => (!x.start || x.start <= now) && (!x.end || x.end >= now) && x.status === "active") || null;
}
function loadGoogleAds(client) {
  if (!client || document.querySelector('script[data-openartlas-adsense="1"]')) {
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_) {}
    return;
  }
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.dataset.openartlasAdsense = "1";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  s.onload = () => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_) {} };
  document.head.appendChild(s);
}

if (typeof window !== "undefined") {
  window.openARTlasInternals = { state, els, parseQuery, normalizeVenue, masterNames, displayNames, workBlob, workSources, worksRail, getFree, getFreeInfo: getFree, getOpen, score, km, haversineKm: km, ruleDate, ics, eventFor, bestSlot, transitUrl, mapSearchUrl, parseDate, compare, venueHeroImage, venueImageCandidates, categoryFallbackImage, runSearch, computeResults, effectiveRadiusKm, openDetail, detailMarkup, nearestFallbackResults, categoryIcon, countryFlag, ratingPanel, ratingValue, publicRatingFor, rateVenue, refreshRatingFor, buildDataStats, updateRefreshStats };
}

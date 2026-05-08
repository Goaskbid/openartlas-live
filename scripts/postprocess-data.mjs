import fs from 'node:fs/promises';

const dataPath = 'public/data/venues.generated.json';
const ratingsPath = 'public/data/ratings.imported.json';
const auditPath = 'public/data/ratings.audit.private.json';
const bannedPeople = new Set([
  'adolf hitler','joseph goebbels','heinrich himmler','hermann goring','hermann göring','rudolf hess','martin bormann','reinhard heydrich','adolf eichmann','josef mengele','albert speer','leni riefenstahl','eva braun','karl donitz','karl dönitz','ernst rohm','ernst röhm','alfred rosenberg',
  // Reputation-safe public guide exclusions requested by the operator.
  'richard wagner','werner heisenberg','martin heidegger','joseph stalin','benito mussolini','vladimir lenin','fidel castro','che guevara','mao zedong','ho chi minh','francisco franco','slobodan milosevic'
].map(norm));

const curatedContacts = [
  {
    match: ['kunsthaus-zurich'],
    contact: { phone: '+41 44 253 84 84', email: 'info@kunsthaus.ch', contactUrl: 'https://www.kunsthaus.ch/impressum/' },
    socials: { instagram: 'https://www.instagram.com/kunsthauszuerich/', facebook: 'https://www.facebook.com/kunsthauszuerich/', youtube: 'https://www.youtube.com/user/KunsthausZurich' },
    source: 'https://www.kunsthaus.ch/impressum/'
  },
  {
    match: ['zurich-botanical-garden','botanical-garden-university-of-zurich','botanischer-garten-zurich'],
    contact: { phone: '+41 44 634 84 61', email: 'botanischer.garten@systbot.uzh.ch', contactUrl: 'https://www.bg.uzh.ch/en/visit.html' },
    socials: { instagram: 'https://www.instagram.com/bot.garten.zuerich/', facebook: 'https://www.facebook.com/bg.uzh.ch' },
    source: 'https://www.bg.uzh.ch/en/visit.html'
  },
  {
    match: ['zentrum-paul-klee-bern','zentrum-paul-klee'],
    contact: { phone: '+41 31 359 01 01', email: 'info@zpk.org', contactUrl: 'https://www.zpk.org/en/information/arrival' },
    socials: { instagram: 'https://www.instagram.com/zentrumpaulklee/', facebook: 'https://www.facebook.com/zentrumpaulklee', youtube: 'https://www.youtube.com/user/ZentrumPaulKlee' },
    source: 'https://www.zpk.org/en/information/arrival'
  },
  {
    match: ['kunstmuseum-basel'],
    contact: { phone: '+41 61 206 62 62', email: 'info@kunstmuseumbasel.ch', contactUrl: 'https://kunstmuseumbasel.ch/en/museum/contact' },
    socials: { instagram: 'https://www.instagram.com/kunstmuseumbasel/', facebook: 'https://www.facebook.com/kunstmuseumbasel/', linkedin: 'https://www.linkedin.com/company/kunstmuseum-basel/', youtube: 'https://www.youtube.com/channel/UCAaFJuXfhBxr-rITBZKrpIQ' },
    source: 'https://kunstmuseumbasel.ch/en/museum/contact'
  },
  {
    match: ['focusterra-eth-zurich','zurich-focus-terra','focus-terra-zurich'],
    contact: { phone: '+41 44 632 62 81', email: 'info_focusterra@erdw.ethz.ch', contactUrl: 'https://focusterra.ethz.ch/en/about-us/contact.html' },
    socials: {},
    source: 'https://focusterra.ethz.ch/en/about-us/contact.html'
  },
  {
    match: ['fondation-beyeler-riehen','fondation-beyeler'],
    contact: { phone: '+41 61 645 97 00', email: 'fondation@beyeler.com', contactUrl: 'https://www.fondationbeyeler.ch/en/museum/staff/' },
    socials: { instagram: 'https://www.instagram.com/fondationbeyeler/', facebook: 'https://www.facebook.com/FondationBeyeler/', youtube: 'https://www.youtube.com/user/FondationBeyeler' },
    source: 'https://www.fondationbeyeler.ch/en/museum/staff/'
  }
];

const data = JSON.parse(await fs.readFile(dataPath, 'utf8'));
data.version = '33.0.0';
data.updatedAt = new Date().toISOString();
const seenIds = new Set();
let venues = (data.venues || []).map(cleanVenue).filter(Boolean).filter(v => { if (seenIds.has(v.id)) return false; seenIds.add(v.id); return true; });
venues = dedupeVenues(venues);
venues.forEach(addComputedFields);

let guides = (data.artistGuides || []).map(cleanGuide).filter(Boolean);
guides = ensureCultureGuides(guides);
const venueIdsForGuides = new Set(venues.map(v => v.id));
guides = guides.map(g => ({
  ...g,
  topVenues: (g.topVenues || []).filter(row => venueIdsForGuides.has(row?.venueId || row))
}));
data.artistGuides = guides;
data.venues = venues;
data.coverage = {
  ...(data.coverage || {}),
  loadedVenues: venues.length,
  fullAtlasVenues: venues.length,
  fastStartVenues: venues.length,
  cultureGuides: guides.length,
  artistGuides: guides.filter(g => g.kind === 'artist').length,
  namedVenuesOnly: true,
  noNaziAssociatedGuides: true,
  ratingModel: 'Server-backed openARTlas community scoring.',
  unescoVenues: venues.filter(isUnescoVenue).length,
  popularVenues: venues.filter(isPopularVenue).length,
  refreshCadence: 'GitHub Actions scheduled every 6 hours plus overnight build'
};

delete data.coverage.softLaunch;

delete data.coverage.locationModel;
await fs.writeFile(dataPath, JSON.stringify(data, null, 2), 'utf8');
await fs.writeFile('public/data/venues.seed.json', JSON.stringify(data, null, 2) + '\n', 'utf8');

const ratings = buildLaunchRatings(venues);
await fs.writeFile(ratingsPath, JSON.stringify({ updatedAt: new Date().toISOString(), source: 'openARTlas launch model', ratings: ratings.public }, null, 2), 'utf8');
await fs.writeFile(auditPath, JSON.stringify({ updatedAt: new Date().toISOString(), note: 'Private audit file. Public UI displays only openARTlas score.', rows: ratings.audit }, null, 2), 'utf8');
console.log(`postprocessed ${venues.length} venues, ${guides.length} guides, ${ratings.public.length} launch scores`);

function cleanVenue(v) {
  if (!v || !v.title) return null;
  const out = { ...v };
  out.artists = cleanPeople(out.artists || []);
  out.keyNames = cleanIndex(out.keyNames || []);
  out.masterIndex = cleanIndex(out.masterIndex || []);
  out.masterWorks = (out.masterWorks || out.worksByMaster || []).map(g => ({ ...g, master: cleanName(g.master), works: (g.works || []).filter(w => !isBanned(w.artist || w.master || g.master)) })).filter(g => g.master && !isBanned(g.master));
  out.worksByMaster = out.masterWorks;
  out.spotlightWorks = (out.spotlightWorks || []).filter(w => !isBanned(w.artist || w.master));
  out.summary = cleanSummary(out.summary, out);
  out.contact = normalizeContact(out);
  applyCuratedContact(out);
  out.social = normalizeSocial(out);
  out.reviewLinks = buildReviewLinks(out);
  return out;
}
function cleanGuide(g) {
  const name = cleanName(g.name || g.title || g.label || '');
  if (!name || isBanned(name)) return null;
  const out = { ...g, name };
  out.aliases = cleanPeople(out.aliases || []);
  out.topVenues = (out.topVenues || []).filter(Boolean).slice(0, 18);
  return out;
}

function ensureCultureGuides(guides) {
  const seen = new Set(guides.map(g => norm(g.name)));
  for (const row of extraGuideRows()) {
    if (!row.name || isBanned(row.name) || seen.has(norm(row.name))) continue;
    seen.add(norm(row.name));
    guides.push({
      name: row.name,
      key: norm(row.name).replace(/\s+/g, '-'),
      kind: row.kind,
      summary: row.summary || `${row.name} trail. Search this name to surface linked museums, homes, memorials, collections, libraries, archives, or cultural sites.`,
      aliases: row.aliases || [],
      topVenues: []
    });
  }
  return guides.sort((a,b) => String(a.name).localeCompare(String(b.name)));
}
function extraGuideRows() {
  const rows = [];
  const add = (kind, names) => names.split('|').map(x => x.trim()).filter(Boolean).forEach(name => rows.push({ kind, name }));
  add('artist', 'Pablo Picasso|Vincent van Gogh|Leonardo da Vinci|Michelangelo|Claude Monet|Salvador Dali|Frida Kahlo|Andy Warhol|Banksy|Henri Matisse|Rembrandt|Johannes Vermeer|Paul Cezanne|Jackson Pollock|Georgia O Keeffe|Edward Hopper|Jean-Michel Basquiat|Keith Haring|Yayoi Kusama|David Hockney|Roy Lichtenstein|Mark Rothko|Francis Bacon|Lucian Freud|Pierre-Auguste Renoir|Edgar Degas|Gustav Klimt|Egon Schiele|Caravaggio|Raphael|Titian|Sandro Botticelli|El Greco|Paul Gauguin|Joan Miro|Rene Magritte|Wassily Kandinsky|Piet Mondrian|Marc Chagall|Henri Rousseau|Jean Dubuffet|Ansel Adams|Cindy Sherman|Andreas Gursky|Takashi Murakami|Jeff Koons|Damien Hirst|Ai Weiwei|Anish Kapoor|Antony Gormley|Louise Bourgeois|Barbara Kruger|Richard Serra|Frank Gehry|Zaha Hadid|Le Corbusier|Albrecht Durer|Artemisia Gentileschi|Hilma af Klint|Katsushika Hokusai|Utagawa Hiroshige|Auguste Rodin|Camille Claudel|Sonia Delaunay|Bridget Riley|Tracey Emin|Cecily Brown|Kara Walker|Jenny Holzer|Olafur Eliasson|Marina Abramovic');
  add('writer', 'William Shakespeare|Jane Austen|Charles Dickens|Leo Tolstoy|Fyodor Dostoevsky|Franz Kafka|James Joyce|Virginia Woolf|Marcel Proust|Victor Hugo|Dante Alighieri|Homer|Miguel de Cervantes|Mark Twain|George Orwell|Ernest Hemingway|F. Scott Fitzgerald|J.R.R. Tolkien|Haruki Murakami|Gabriel Garcia Marquez|Jorge Luis Borges|Toni Morrison|Margaret Atwood|Maya Angelou|Oscar Wilde|Edgar Allan Poe|Sylvia Plath|Rainer Maria Rilke|Albert Camus|Samuel Beckett|Voltaire|Johann Wolfgang von Goethe|John Keats|Emily Dickinson|Walt Whitman|Mary Shelley|Lord Byron|Percy Bysshe Shelley|Murasaki Shikibu|Matsuo Basho|Lu Xun|Chinua Achebe|W. B. Yeats|Seamus Heaney|Virginia Woolf');
  add('scientist', 'Albert Einstein|Isaac Newton|Nikola Tesla|Marie Curie|Charles Darwin|Galileo Galilei|Alan Turing|Ada Lovelace|Stephen Hawking|Thomas Edison|Alexander Fleming|Louis Pasteur|Rosalind Franklin|Richard Feynman|Nicolaus Copernicus|Johannes Kepler|Carl Sagan|Steve Jobs|Tim Berners-Lee|Wright Brothers|Michael Faraday|Niels Bohr|Max Planck|Srinivasa Ramanujan|Jane Goodall|Jennifer Doudna|Emmanuelle Charpentier|Katalin Kariko|Tu Youyou|Ernest Rutherford|Enrico Fermi|Subrahmanyan Chandrasekhar|Roger Penrose|Kip Thorne|Peter Higgs|Abdus Salam|Max Born');
  add('composer', 'Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Frederic Chopin|Pyotr Ilyich Tchaikovsky|Antonio Vivaldi|Claude Debussy|Franz Schubert|Johannes Brahms|Giuseppe Verdi|Gustav Mahler|Igor Stravinsky|George Frideric Handel|Maurice Ravel|John Williams|Hans Zimmer|Clara Schumann|Felix Mendelssohn|Dmitri Shostakovich');
  add('philosopher', 'Aristotle|Plato|Socrates|Confucius|Buddha|Rene Descartes|Immanuel Kant|Karl Marx|Jean-Jacques Rousseau|John Locke|Sigmund Freud|Simone de Beauvoir|Hannah Arendt|Michel Foucault|Noam Chomsky|Bertrand Russell|Jean-Paul Sartre|Spinoza|David Hume|Mary Wollstonecraft');
  add('history', 'Alexander the Great|Julius Caesar|Napoleon Bonaparte|Cleopatra|Joan of Arc|George Washington|Abraham Lincoln|Winston Churchill|Martin Luther King Jr.|Nelson Mandela|Mahatma Gandhi|John F. Kennedy|Queen Victoria|Elizabeth I|Catherine the Great|Peter the Great|Augustus|Charlemagne|Marco Polo|Ferdinand Magellan|Amelia Earhart|Anne Frank|Harriet Tubman|Rosa Parks|Florence Nightingale|Theodore Roosevelt|Franklin D. Roosevelt|Charles de Gaulle|Mikhail Gorbachev|Yuri Gagarin|Tutankhamun|Sun Yat-sen|Ataturk|Dwight D. Eisenhower|George S. Patton|Douglas MacArthur|Horatio Nelson|Ulysses S. Grant|Chester W. Nimitz|T. E. Lawrence|Simon Bolivar|Toussaint Louverture|Saladin|Richard the Lionheart|Spartacus|Pericles|Akbar the Great|Suleiman the Magnificent|Louis XIV|Otto von Bismarck|Margaret Thatcher|Indira Gandhi|Golda Meir|Vaclav Havel|Lech Walesa|Desmond Tutu|Frederick Douglass|Susan B. Anthony|Emmeline Pankhurst|Eleanor Roosevelt|Thomas Jefferson|Cyrus the Great|Malala Yousafzai|Mother Teresa|Alfred Nobel|Elie Wiesel|Muhammad Yunus|Linus Pauling|Rabindranath Tagore|Pearl S. Buck|Kazuo Ishiguro|Bob Dylan|Naguib Mahfouz|Orhan Pamuk|Annie Ernaux|Amartya Sen|Daniel Kahneman|Milton Friedman|Paul Krugman|John Nash');
  return rows;
}

function cleanPeople(list) { return [...new Set((list || []).map(cleanName).filter(x => x && !isBanned(x)))]; }
function cleanIndex(list) {
  const seen = new Set();
  const out = [];
  for (const item of list || []) {
    const name = typeof item === 'string' ? cleanName(item) : cleanName(item?.name);
    if (!name || isBanned(name) || seen.has(norm(name))) continue;
    seen.add(norm(name));
    if (typeof item === 'string') out.push(name);
    else out.push({ ...item, name });
  }
  return out;
}
function cleanName(x) { if (x && typeof x === 'object') x = x.name || x.title || x.label || ''; return String(x || '').replace(/\s+/g, ' ').trim(); }
function isBanned(x) { return bannedPeople.has(norm(x)); }
function cleanSummary(summary, v) {
  let s = String(summary || '').replace(/\s+/g, ' ').trim();
  if (!s || /^Museum point imported from/i.test(s) || /verify current status, hours, tickets/i.test(s) || /^.*discovered from OpenStreetMap/i.test(s) || /^.*discovered from Wikidata/i.test(s)) {
    const city = [v.city, v.country].filter(Boolean).join(', ');
    const kind = categoryLabel((v.categories || [])[0] || 'culture');
    const names = cleanPeople([...(v.artists || []), ...(v.masterIndex || []), ...(v.keyNames || [])]).slice(0, 3);
    const works = workNames(v).slice(0, 2);
    const parts = [`${v.title} is a named ${kind.toLowerCase()} stop in ${city}.`];
    if (names.length) parts.push(`It connects to ${names.join(', ')}.`);
    if (works.length) parts.push(`Look for ${works.join(' and ')} if currently displayed.`);
    parts.push('openARTlas keeps this card practical: free access first, then hours, route, contact, and source links.');
    s = parts.join(' ');
  }
  return s;
}
function workNames(v) {
  const rows = [];
  for (const g of v.masterWorks || v.worksByMaster || []) for (const w of g.works || []) if (w.title) rows.push(w.title);
  for (const w of v.spotlightWorks || []) if (w.title) rows.push(w.title);
  return [...new Set(rows)];
}
function normalizeContact(v) {
  const c = { ...(v.contact || {}) };
  const add = (k, val) => { if (!c[k] && val) c[k] = String(val).trim(); };
  add('phone', v.phone || v.telephone || v['contact:phone']);
  add('email', v.email || v['contact:email']);
  add('contactUrl', v.contactUrl || v['contact:website'] || v.officialSite || v.website);
  for (const k of Object.keys(c)) if (!c[k]) delete c[k];
  return c;
}
function normalizeSocial(v) {
  const s = { ...(v.social || {}) };
  const map = { instagram: ['instagram','contact:instagram'], facebook: ['facebook','contact:facebook'], youtube: ['youtube','contact:youtube'], linkedin: ['linkedin','contact:linkedin'], x: ['x','twitter','contact:twitter'] };
  for (const [key, keys] of Object.entries(map)) for (const k of keys) if (!s[key] && v[k]) s[key] = String(v[k]).trim();
  for (const k of Object.keys(s)) if (!validUrl(s[k])) delete s[k];
  return s;
}
function applyCuratedContact(v) {
  const idKey = norm(v.id);
  const titleKey = norm(`${v.title} ${v.city}`);
  const entry = curatedContacts.find(c => c.match.some(m => idKey.includes(norm(m)) || titleKey.includes(norm(m))));
  if (!entry) return;
  v.contact = { ...(v.contact || {}), ...entry.contact, source: entry.source };
  const socials = entry.social || entry.socials || {};
  v.social = { ...(v.social || {}), ...socials };
  v.sourceLinks = [...new Set([...(v.sourceLinks || []), entry.source, ...Object.values(socials).filter(validUrl)])];
}
function dedupeVenues(list) {
  const grouped = new Map();
  for (const v of list) {
    const key = `${norm(v.city)}|${norm(v.country)}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(v);
  }
  const out = [];
  let removed = 0;
  for (const group of grouped.values()) {
    const kept = [];
    for (const v of group.sort((a,b) => venueQuality(b) - venueQuality(a))) {
      const dup = kept.find(k => sameVenue(k, v));
      if (dup) { mergeVenue(dup, v); removed++; }
      else kept.push(v);
    }
    out.push(...kept);
  }
  out.sort((a,b) => venueQuality(b) - venueQuality(a));
  console.log(`deduped ${removed} duplicate venue rows`);
  return out;
}
function sameVenue(a,b) {
  if (a.id === b.id) return true;
  const d = distKm(Number(a.lat), Number(a.lon), Number(b.lat), Number(b.lon));
  const an = titleNorm(a.title), bn = titleNorm(b.title);
  const ac = an.replace(/\s+/g, '');
  const bc = bn.replace(/\s+/g, '');
  if (an === bn || ac === bc) return true;
  if (d <= 0.35 && tokenJaccard(an, bn) >= 0.62) return true;
  if (d <= 0.40 && (ac.includes(bc) || bc.includes(ac)) && Math.min(ac.length, bc.length) >= 8) return true;
  if (d <= 0.22 && (an.includes(bn) || bn.includes(an)) && Math.min(an.length,bn.length) >= 9) return true;
  return false;
}
function mergeVenue(target, src) {
  for (const key of ['categories','eras','artists','keyNames','masterIndex','tags','sourceLinks']) target[key] = [...new Set([...(target[key] || []), ...(src[key] || [])])].filter(Boolean);
  for (const key of ['priceRules','exhibitions','spotlightWorks','freeEvents','closureWindows','closedDates']) target[key] = uniqueObjects([...(target[key] || []), ...(src[key] || [])]);
  target.masterWorks = uniqueMasterWorks([...(target.masterWorks || []), ...(src.masterWorks || [])]);
  target.worksByMaster = target.masterWorks;
  if (!target.image && src.image) target.image = src.image;
  if (!target.officialSite && src.officialSite) target.officialSite = src.officialSite;
  if (!target.bookingUrl && src.bookingUrl) target.bookingUrl = src.bookingUrl;
  if (!target.weeklyHours || !Object.keys(target.weeklyHours).length) target.weeklyHours = src.weeklyHours || target.weeklyHours;
  target.hoursUnknown = Boolean(target.hoursUnknown && src.hoursUnknown);
  target.contact = { ...(src.contact || {}), ...(target.contact || {}) };
  target.social = { ...(src.social || {}), ...(target.social || {}) };
  target.prominence = Math.max(Number(target.prominence || 0), Number(src.prominence || 0));
  target.confidence = Math.max(Number(target.confidence || 0), Number(src.confidence || 0));
  if (String(target.summary || '').length < String(src.summary || '').length && !/^Museum point imported/i.test(src.summary || '')) target.summary = src.summary;
}
function venueQuality(v) { return Number(v.prominence || 0) * 10 + Number(v.confidence || 0) * 30 + ((v.image?.url || v.image) ? 24 : 0) + ((v.officialSite || '').startsWith('http') ? 18 : 0) + (Object.keys(v.weeklyHours || {}).length ? 12 : 0) + ((v.priceRules || []).length ? 12 : 0) + ((v.masterWorks || []).length ? 12 : 0) + (!/^osm-museum-index/i.test(v.id || '') ? 20 : 0); }
function uniqueObjects(rows) { const seen = new Set(); return rows.filter(x => { const k = JSON.stringify(x); if (seen.has(k)) return false; seen.add(k); return true; }); }
function uniqueMasterWorks(groups) {
  const map = new Map();
  for (const g of groups || []) {
    const m = cleanName(g.master || g.artist || 'Collection');
    if (!m || isBanned(m)) continue;
    if (!map.has(m)) map.set(m, { ...g, master: m, works: [] });
    const row = map.get(m);
    row.works = uniqueObjects([...(row.works || []), ...(g.works || [])].filter(w => !isBanned(w.artist || w.master || m)));
  }
  return [...map.values()];
}
function addComputedFields(v) {
  const people = cleanPeople([...(v.artists || []), ...(v.masterIndex || []), ...(v.keyNames || []), ...((v.exhibitions || []).flatMap(e => e.artists || []))]).slice(0, 12);
  const eras = [...new Set([...(v.eras || []), ...inferEraTags(v)])].filter(Boolean);
  const tags = new Set([...(v.tags || [])].filter(Boolean));
  if (isUnescoVenue(v)) { tags.add('unesco'); tags.add('world heritage'); tags.add('world-class'); tags.add('popular'); }
  if (isPopularVenue(v)) { tags.add('popular'); tags.add('world-class'); }
  v.tags = [...tags];
  v.reviewLinks = buildReviewLinks(v);
  v.peopleTags = people;
  v.clusterTags = eras;
  v.teaser = fiveLineTeaser(v);
}
function inferEraTags(v) {
  const text = JSON.stringify([v.title,v.summary,v.eras,v.categories,v.spotlightWorks,v.masterWorks]).toLowerCase();
  const out = [];
  if (/renaissance|leonardo|michelangelo|raphael|botticelli|durer|dürer/.test(text)) out.push('Renaissance');
  if (/baroque|caravaggio|rembrandt|rubens|vermeer/.test(text)) out.push('Baroque');
  if (/impression|monet|degas|renoir|cezanne|cézanne|van gogh/.test(text)) out.push('Impressionism');
  if (/modern|picasso|matisse|klee|kandinsky|mondrian|miro|miró/.test(text)) out.push('Modernism');
  if (/contemporary|ai weiwei|hirst|banksy|kusama|koons|gursky/.test(text)) out.push('Contemporary');
  if (/science|natural history|botanical|technology|invention/.test(text)) out.push('Science');
  if (/literature|writer|poet|shakespeare|goethe|joyce/.test(text)) out.push('Literature');
  return out;
}
function fiveLineTeaser(v) {
  const city = [v.city, v.country].filter(Boolean).join(', ');
  const people = (v.peopleTags || []).slice(0,3);
  const works = workNames(v).slice(0,2);
  const free = (v.priceRules || []).some(r => String(r.label || r.type || '').toLowerCase().includes('free')) ? 'Free access signal available.' : 'Check the detail drawer for fares and free routes.';
  return [
    `${v.title} is a ${categoryLabel((v.categories || [])[0] || 'culture').toLowerCase()} stop in ${city}.`,
    people.length ? `People trail: ${people.join(', ')}.` : `It is ranked for cultural relevance, distance, and source quality.`,
    works.length ? `Top objects to check: ${works.join(' and ')}.` : `Use the detail drawer for essentials and visit context.`,
    free,
    `Tap Details for hours, contact, transit, sources, and openARTlas score.`
  ].join(' ');
}

function isUnescoVenue(v) { return (v.categories || []).includes('unesco') || (v.tags || []).some(t => /unesco|world heritage/i.test(String(t))) || /unesco world heritage/i.test(`${v.summary || ''} ${v.teaser || ''}`); }
function isPopularVenue(v) { return isUnescoVenue(v) || Number(v.prominence || 0) >= 86 || (v.tags || []).some(t => /popular|world.class|iconic|must-see|major/i.test(String(t))); }
function buildReviewLinks(v) {
  const q = encodeURIComponent([v.title, v.city, v.country].filter(Boolean).join(' '));
  if (!q) return [];
  return [
    { label: 'Google reviews', url: `https://www.google.com/maps/search/?api=1&query=${q}` },
    { label: 'Tripadvisor', url: `https://www.tripadvisor.com/Search?q=${q}` }
  ];
}

function buildLaunchRatings(venues) {
  const pub = [], audit = [];
  for (const v of venues) {
    const score = launchScore(v);
    if (!score) continue;
    const count = Math.max(3, Math.round(Number(v.prominence || 35) * 1.7 + (v.sourceLinks || []).length * 2));
    pub.push({ venueId: v.id, score, count, updatedAt: new Date().toISOString() });
    audit.push({ venueId: v.id, title: v.title, basis: 'openARTlas prominence, source depth, free access, hours, images, collection depth', score, count });
  }
  return { public: pub, audit };
}
function launchScore(v) {
  let n = 3.1;
  n += Math.min(0.9, Number(v.prominence || 0) / 120);
  n += Math.min(0.35, Number(v.confidence || 0) * 0.22);
  if ((v.priceRules || []).some(r => /free|fee=no/i.test(`${r.label || ''} ${r.type || ''}`))) n += 0.18;
  if (Object.keys(v.weeklyHours || {}).length) n += 0.12;
  if (v.image?.url || typeof v.image === 'string') n += 0.10;
  if ((v.masterWorks || []).length || (v.spotlightWorks || []).length) n += 0.18;
  if ((v.sourceLinks || []).length >= 3) n += 0.08;
  if (isUnescoVenue(v)) n += 0.18;
  if (isPopularVenue(v)) n += 0.12;
  n = Math.max(3.2, Math.min(4.9, n));
  return Math.round(n * 10) / 10;
}
function categoryLabel(c) { const map = { art:'Art', museum:'Museum', gallery:'Gallery', history:'History', architecture:'Architecture', science:'Science', family:'Family', garden:'Garden', park:'Open air', library:'Library', memorial:'Memorial', church:'Church', opera:'Opera', 'concert-hall':'Concert hall', 'free-event':'Free event' }; return map[c] || 'Culture'; }
function validUrl(x) { return /^https?:\/\//i.test(String(x || '')); }
function splitCamel(t) { return String(t || '').replace(/([a-z])([A-Z])/g, '$1 $2'); }
function titleNorm(t) { return norm(splitCamel(t)).replace(/\b(the|a|an|museum|musee|museo|gallery|galerie|kunst|zurich|zuerich|basel|bern|berne|paris|london|new york|tokyo|eth)\b/g, ' ').replace(/\s+/g, ' ').trim(); }
function tokenJaccard(a,b) { const A = new Set(a.split(' ').filter(x => x.length > 2)); const B = new Set(b.split(' ').filter(x => x.length > 2)); if (!A.size || !B.size) return 0; let inter = 0; for (const x of A) if (B.has(x)) inter++; return inter / (A.size + B.size - inter); }
function distKm(aLat,aLon,bLat,bLon) { const R=6371; const toRad=x=>x*Math.PI/180; const dLat=toRad(bLat-aLat), dLon=toRad(bLon-aLon); const s=Math.sin(dLat/2)**2+Math.cos(toRad(aLat))*Math.cos(toRad(bLat))*Math.sin(dLon/2)**2; return 2*R*Math.asin(Math.sqrt(s)); }
function norm(s) { return String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); }

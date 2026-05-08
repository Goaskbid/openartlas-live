export async function fetchOverpassVenuesNearCity({ city, country, lat, lon, radiusKm = 20, limit = 160 }) {
  const radius = Math.round(radiusKm * 1000);
  const query = `[out:json][timeout:45];(
    nwr(around:${radius},${lat},${lon})["tourism"~"museum|gallery|attraction|theme_park|artwork"];
    nwr(around:${radius},${lat},${lon})["historic"];
    nwr(around:${radius},${lat},${lon})["leisure"~"stadium|park|garden"];
    nwr(around:${radius},${lat},${lon})["amenity"~"arts_centre|theatre|public_building|library"];
  );out tags center ${limit};`;
  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8", "User-Agent": "openARTlasAtlas/5.0" },
    body: new URLSearchParams({ data: query })
  });
  if (!res.ok) throw new Error(`Overpass failed for ${city}: ${res.status}`);
  const json = await res.json();
  return (json.elements || []).map(element => ({ source: "overpass", city, country, element }));
}

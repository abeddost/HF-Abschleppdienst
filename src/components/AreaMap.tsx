import { site } from "@/lib/site";

/*
 * A small map of the area around the base, drawn to scale from real
 * coordinates. 1 km = 20 units, the base sits at 0,0, north is up.
 * Towns in site.towns without coordinates here are simply not drawn.
 */
const BASE = { lat: 49.935, lon: 8.32 };
const KM = 20;
const KM_PER_LON = 71.7; // at about 50° north
const KM_PER_LAT = 111.2;

const COORDS: Record<string, { lat: number; lon: number; side?: "left" }> = {
  Mainz: { lat: 49.999, lon: 8.273, side: "left" },
  Laubenheim: { lat: 49.963, lon: 8.303, side: "left" },
  Nackenheim: { lat: 49.915, lon: 8.339 },
  "Gau-Bischofsheim": { lat: 49.917, lon: 8.276, side: "left" },
  Harxheim: { lat: 49.906, lon: 8.255, side: "left" },
  Lörzweiler: { lat: 49.896, lon: 8.295 },
  Nierstein: { lat: 49.87, lon: 8.338 },
  Oppenheim: { lat: 49.856, lon: 8.36 },
};

const project = (lat: number, lon: number) => ({
  x: (lon - BASE.lon) * KM_PER_LON * KM,
  y: (BASE.lat - lat) * KM_PER_LAT * KM,
});

// the Rhine, roughly, from Oppenheim in the south to Mainz in the north (km)
const RHINE = [
  [5.2, 11],
  [4.2, 8.6],
  [2.9, 6.2],
  [2.5, 3.4],
  [2.1, 0.6],
  [1.1, -2.2],
  [-0.4, -4.8],
  [-1.6, -6.8],
  [-2.6, -8.8],
  [-3.8, -11],
]
  .map(([x, y]) => `${x * KM},${y * KM}`)
  .join(" ");

export function AreaMap() {
  const towns = site.towns
    .filter((name) => COORDS[name])
    .map((name) => ({ name, ...COORDS[name], ...project(COORDS[name].lat, COORDS[name].lon) }));

  return (
    <figure className="area-map">
      <svg
        viewBox="-230 -230 460 460"
        role="img"
        aria-label={`Karte: ${site.city} und die Orte im Umkreis von 10 Kilometern`}
      >
        <defs>
          <radialGradient id="map-glow">
            <stop offset="0" stopColor="var(--color-signal)" stopOpacity="0.22" />
            <stop offset="1" stopColor="var(--color-signal)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle r="210" fill="url(#map-glow)" />
        <circle r={10 * KM} className="map-ring" />
        <circle r={5 * KM} className="map-ring" />
        <text x={-10 * KM} y="4" className="map-ring-label">10 km</text>
        <text x={-5 * KM} y="4" className="map-ring-label">5 km</text>

        <polyline points={RHINE} className="map-river" />
        <text x="74" y="122" className="map-river-label" transform="rotate(-80 74 122)">
          Rhein
        </text>

        {towns.map((t) => (
          <g key={t.name}>
            <circle cx={t.x} cy={t.y} r={t.name === "Mainz" ? 5 : 3.5} className="map-town" />
            <text
              x={t.side === "left" ? t.x - 9 : t.x + 9}
              y={t.y + 4.5}
              textAnchor={t.side === "left" ? "end" : "start"}
              className="map-label"
            >
              {t.name}
            </text>
          </g>
        ))}

        <circle r="16" className="map-pulse" />
        <circle r="7" className="map-base" />
        <text x="14" y="-12" className="map-base-label">
          {site.city}
        </text>

        <g transform="translate(196 -196)" className="map-north">
          <path d="M0 -14 6 4 0 0 -6 4z" />
          <text y="20">N</text>
        </g>
      </svg>
      <figcaption className="text-small mt-3 text-paper/60">
        Unser Standort und die Orte in der Nähe. Wir fahren bis zu{" "}
        {site.radiusKm} km weit.
      </figcaption>
    </figure>
  );
}

import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import { BASE, PLACES, distanceKm } from "@/lib/places";

/*
 * A small map of the service area, drawn to scale from real coordinates:
 * 1 km = 7 units, the base (Bodenheim) at 0,0, north up, rings at 10/20/30 km.
 * Cities with their own page link to it. `highlight` marks one city and draws
 * the straight line from the base with its distance.
 * Without `highlight` (home page) the map draws itself once it scrolls into
 * view: rings spread out, then a dot runs to each big city, nearest first.
 * The animation hangs on the page's reveal system (data-reveal / data-shown).
 */
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const KM = 7;
const KM_PER_LON = 71.7; // at about 50° north
const KM_PER_LAT = 111.2;

const project = (lat: number, lon: number) => ({
  x: (lon - BASE.lon) * KM_PER_LON * KM,
  y: (BASE.lat - lat) * KM_PER_LAT * KM,
});
const path = (pts: [number, number][]) => pts.map(([x, y]) => `${x * KM},${y * KM}`).join(" ");

// the rivers, roughly, in km from the base (x east, y south)
const RHINE = path([
  [6, 24], [4.4, 14], [3.4, 8.6], [2.3, 5], [2.3, 2], [1.6, -1], [0.5, -3.5], [-1, -5.6],
  [-2.2, -7.6], [-4.7, -11.2], [-8.6, -11.8], [-14.3, -10.6], [-18.6, -7.4], [-26, -6.6], [-34, -6],
]);
const MAIN = path([
  [36, -17.8], [30, -18.6], [25.8, -18.9], [20, -17.6], [16.1, -17.6], [15.1, -14.5],
  [12, -10.6], [9.7, -8.3], [6.5, -7.3], [2.9, -7.4], [-0.7, -7.3], [-2.2, -7.6],
]);

export function AreaMap({ highlight }: { highlight?: string }) {
  const towns = site.towns
    .filter((name) => PLACES[name])
    .map((name) => ({ name, ...PLACES[name], ...project(PLACES[name].lat, PLACES[name].lon) }));
  const hi = highlight ? towns.find((t) => t.name === highlight) : undefined;
  // big cities, nearest first: the order the dots run in
  const order = towns
    .filter((t) => t.slug)
    .sort((a, b) => distanceKm(a.lat, a.lon) - distanceKm(b.lat, b.lon))
    .map((t) => t.name);

  return (
    <figure className="area-map">
      <svg
        className={hi ? undefined : "map-intro"}
        viewBox="-250 -250 500 500"
        role="img"
        aria-label={
          hi
            ? `Karte: ${hi.name} liegt ${Math.round(distanceKm(hi.lat, hi.lon))} km Luftlinie von ${site.city} entfernt`
            : `Karte: ${site.city} und die Städte im Umkreis von 30 Kilometern`
        }
      >
        <defs>
          <radialGradient id="map-glow">
            <stop offset="0" stopColor="var(--color-signal)" stopOpacity="0.2" />
            <stop offset="1" stopColor="var(--color-signal)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle r="235" fill="url(#map-glow)" />
        {[10, 20, 30].map((r, i) => (
          <g key={r} className="map-ring-g" style={vars({ "--d": i })}>
            <circle r={r * KM} className="map-ring" />
            <text x={-r * KM} y="4" className="map-ring-label">
              {r} km
            </text>
          </g>
        ))}

        <polyline points={RHINE} className="map-river" />
        <polyline points={MAIN} className="map-river map-river-small" />
        <text x="40" y="130" className="map-river-label" transform="rotate(-80 40 130)">
          Rhein
        </text>
        <text x="72" y="-62" className="map-river-label" transform="rotate(-20 72 -62)">
          Main
        </text>

        {hi ? (
          <g className="map-route">
            <line x1="0" y1="0" x2={hi.x} y2={hi.y} />
            <text x={hi.x / 2 + 8} y={hi.y / 2 - 6}>
              {Math.round(distanceKm(hi.lat, hi.lon))} km
            </text>
          </g>
        ) : null}

        {!hi
          ? order.map((name, i) => {
              const t = towns.find((x) => x.name === name)!;
              return (
                <g key={name} className="map-run" style={vars({ "--i": i, "--x": `${t.x}px`, "--y": `${t.y}px` })}>
                  <line x1="0" y1="0" x2={t.x} y2={t.y} pathLength={1} className="map-run-line" />
                  <circle r="5" className="map-run-dot" />
                </g>
              );
            })
          : null}

        {towns.map((t) => {
          const big = !!t.slug;
          const on = hi?.name === t.name;
          const i = order.indexOf(t.name);
          const label = (
            <text
              x={t.side === "left" ? t.x - 10 : t.x + 10}
              y={t.y + 4.5}
              textAnchor={t.side === "left" ? "end" : "start"}
              className={on ? "map-label map-label-on" : big ? "map-label map-label-big" : "map-label"}
            >
              {t.label}
            </text>
          );
          return (
            <g key={t.name} className={big ? "map-city" : "map-city map-city-small"} style={vars({ "--i": Math.max(0, i) })}>
              <circle cx={t.x} cy={t.y} r={on ? 7 : big ? 5 : 3.5} className={on ? "map-town map-town-on" : "map-town"} />
              {t.slug && !on ? <a href={`/abschleppdienst/${t.slug}`}>{label}</a> : label}
              {big && !hi ? (
                <text
                  x={t.side === "left" ? t.x - 10 : t.x + 10}
                  y={t.y + 19}
                  textAnchor={t.side === "left" ? "end" : "start"}
                  className="map-dist"
                >
                  {Math.round(distanceKm(t.lat, t.lon))} km
                </text>
              ) : null}
            </g>
          );
        })}

        <circle r="16" className="map-pulse" />
        <circle r="7" className="map-base" />
        <text x="12" y="31" className="map-base-label">
          {site.city}
        </text>

        <g transform="translate(222 -222)" className="map-north">
          <path d="M0 -14 6 4 0 0 -6 4z" />
          <text y="20">N</text>
        </g>
      </svg>
      <figcaption className="text-small mt-3 text-paper/60">
        {hi
          ? `Luftlinie von unserem Standort in ${site.city} nach ${hi.name}. Die Fahrstrecke ist länger.`
          : `Luftlinie ab ${site.city}. Wir fahren bis zu ${site.radiusKm} km weit.`}
      </figcaption>
    </figure>
  );
}

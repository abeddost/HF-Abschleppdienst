/**
 * Real coordinates of the base and the towns on the map (WGS84, town centres).
 * Used for the to-scale map and for the straight-line distances on the city pages.
 */
export const BASE = { name: "Bodenheim", lat: 49.935, lon: 8.32 };

export type Place = {
  lat: number;
  lon: number;
  /** short label for the map */
  label: string;
  /** which side of the dot the map label sits on */
  side?: "left" | "right";
  /** the city has its own page under /abschleppdienst/<slug> */
  slug?: string;
};

export const PLACES: Record<string, Place> = {
  Mainz: { lat: 50.0, lon: 8.271, label: "Mainz", side: "left", slug: "mainz" },
  Wiesbaden: { lat: 50.082, lon: 8.24, label: "Wiesbaden", side: "left", slug: "wiesbaden" },
  "Frankfurt am Main": { lat: 50.111, lon: 8.682, label: "Frankfurt", side: "left", slug: "frankfurt" },
  Darmstadt: { lat: 49.873, lon: 8.651, label: "Darmstadt", side: "left", slug: "darmstadt" },
  "Rüsselsheim am Main": { lat: 49.99, lon: 8.413, label: "Rüsselsheim", side: "right", slug: "ruesselsheim" },
  "Ingelheim am Rhein": { lat: 49.977, lon: 8.056, label: "Ingelheim", side: "left" },
  "Groß-Gerau": { lat: 49.921, lon: 8.485, label: "Groß-Gerau", side: "right" },
  Nierstein: { lat: 49.87, lon: 8.338, label: "Nierstein", side: "left" },
  Oppenheim: { lat: 49.856, lon: 8.36, label: "Oppenheim", side: "right" },
};

/** straight-line distance from the base in km (haversine) */
export function distanceKm(lat: number, lon: number) {
  const R = 6371;
  const r = Math.PI / 180;
  const dLat = (lat - BASE.lat) * r;
  const dLon = (lon - BASE.lon) * r;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(BASE.lat * r) * Math.cos(lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** "rund 17 km" */
export const roughKm = (lat: number, lon: number) => `rund ${Math.round(distanceKm(lat, lon))} km`;

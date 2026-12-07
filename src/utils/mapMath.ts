export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface RouteEstimate {
  distanceKm: number;
  walkMinutes: number;
  evMinutes: number;
  busMinutes: number;
}

const EARTH_RADIUS_KM = 6371;

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Computes straight-line Haversine distance in kilometers, scaled by 1.24x
 * urban street tortuosity factor for central Hanoi avenues.
 */
export function calculateUrbanDistanceKm(from: GeoPoint, to: GeoPoint): number {
  if (from.lat === to.lat && from.lng === to.lng) {
    return 0;
  }
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.lat)) *
      Math.cos(toRad(to.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const straightKm = EARTH_RADIUS_KM * c;
  return Math.round(straightKm * 1.24 * 10) / 10;
}

/**
 * Estimates walking, EV taxi (Xanh SM/Grab), and public bus travel times
 * between two Hanoi points.
 */
export function estimateTravelRoutes(from: GeoPoint, to: GeoPoint): RouteEstimate {
  const distanceKm = calculateUrbanDistanceKm(from, to);
  if (distanceKm === 0) {
    return {
      distanceKm: 0,
      walkMinutes: 0,
      evMinutes: 0,
      busMinutes: 0,
    };
  }
  const walkMinutes = Math.max(1, Math.round((distanceKm / 4.5) * 60));
  const evMinutes = Math.max(3, Math.round((distanceKm / 22) * 60 + 2));
  const busMinutes = Math.max(5, Math.round((distanceKm / 14) * 60 + 5));

  return {
    distanceKm,
    walkMinutes,
    evMinutes,
    busMinutes,
  };
}

export function clampZoom(zoom: number, min = 1, max = 2.4): number {
  return Math.min(max, Math.max(min, Math.round(zoom * 100) / 100));
}

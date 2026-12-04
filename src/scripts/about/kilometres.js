// How far the visitor is from the desk in Dublin: arithmetic only, no network (features/distance.js asks).

export const DUBLIN = [53.3498, -6.2603];
const EARTH_KM = 6371;
/** Closer than this the visitor is "a few minutes" away. */
const NEAR_KM = 8;
/** Distances are rounded to this, so they do not look more exact than an IP address is. */
const STEP_KM = 5;

/** Kilometres between two [latitude, longitude] points on the globe. */
export function kmBetween([lat1, lon1], [lat2, lon2]) {
  const rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return EARTH_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** What to show for a place: 'near', or the distance rounded to 5 km. Null when the place is not two numbers. */
export function distanceFrom(place) {
  if (!place || !place.every(Number.isFinite)) return null;
  const km = kmBetween(place, DUBLIN);
  return km < NEAR_KM ? 'near' : Math.round(km / STEP_KM) * STEP_KM;
}

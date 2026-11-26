const EARTH_RADIUS_KM = 6371;
const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Great-circle distance (km) and initial bearing (radians, 0 = north, clockwise) between two points. */
export function distanceAndBearing(
  from: { latitude: number; longitude: number },
  to: { latitude: number; longitude: number },
): { km: number; bearing: number } {
  const p1 = toRad(from.latitude);
  const p2 = toRad(to.latitude);
  const dl = toRad(to.longitude - from.longitude);
  const a = Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  const km = 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
  const bearing = Math.atan2(
    Math.sin(dl) * Math.cos(p2),
    Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl),
  );
  return { km, bearing };
}

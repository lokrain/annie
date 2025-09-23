export type LatLng = { lat: number; lng: number };
export type BBox = { minLat: number; minLng: number; maxLat: number; maxLng: number };

export function bboxFromCenterRadius(center: LatLng, radiusKm: number): BBox {
  const latDegreeKm = 110.574; // approx
  const lngDegreeKm = 111.320 * Math.cos((center.lat * Math.PI) / 180);
  const dLat = radiusKm / latDegreeKm;
  const dLng = radiusKm / lngDegreeKm;
  return {
    minLat: center.lat - dLat,
    minLng: center.lng - dLng,
    maxLat: center.lat + dLat,
    maxLng: center.lng + dLng,
  };
}

export function randomPointInBBox(b: BBox, rand: () => number): LatLng {
  return {
    lat: b.minLat + rand() * (b.maxLat - b.minLat),
    lng: b.minLng + rand() * (b.maxLng - b.minLng),
  };
}

export function offsetMeters(point: LatLng, dxMeters: number, dyMeters: number): LatLng {
  const dLat = dyMeters / 111320; // meters per degree latitude
  const dLng = dxMeters / (111320 * Math.cos((point.lat * Math.PI) / 180));
  return { lat: point.lat + dLat, lng: point.lng + dLng };
}

export function clampBBox(b: BBox): BBox {
  return {
    minLat: Math.max(-90, Math.min(90, b.minLat)),
    maxLat: Math.max(-90, Math.min(90, b.maxLat)),
    minLng: ((b.minLng + 180) % 360) - 180,
    maxLng: ((b.maxLng + 180) % 360) - 180,
  };
}

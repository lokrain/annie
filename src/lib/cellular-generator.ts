import { createRng, RNG } from "@/lib/prng";
import { randomPointInBBox, bboxFromCenterRadius, type BBox, type LatLng, offsetMeters } from "@/lib/geo";
import { Operators, defaultOperatorCode, type OperatorPreset, type RadioTech } from "@/lib/cellular-presets";

export type Cell = {
  tech: RadioTech;
  band: string;
  sectorAzimuth: number; // degrees 0-360
  beamwidth: number; // degrees, typical 65
  pci?: number; // LTE/NR
  eci?: number; // LTE
  nci?: string; // NR gNodeB + Cell ID: show as string to avoid 64-bit issues
  arfcn?: number; // GSM
  uarfcn?: number; // UMTS
  earfcn?: number; // LTE
  nrarfcn?: number; // NR
};

export type Tower = {
  id: string; // deterministic ID
  operator: string; // operator code
  mcc: string;
  mnc: string;
  location: LatLng;
  elevationMeters: number;
  sectors: Array<{
    azimuth: number; // 0-360
    beamwidth: number; // deg
    downtilt: number; // deg
    cells: Cell[];
  }>;
};

export type GeneratorParams = {
  operator?: string; // operator code from presets
  seed: string;
  count: number; // approx number of towers
  // region of operation
  center?: LatLng;
  radiusKm?: number; // if center provided
  bbox?: BBox; // alternative region box
};

const DEFAULT_BEAMWIDTH = 65;

function chooseBBox(params: GeneratorParams): BBox {
  if (params.bbox) return params.bbox;
  // Fallback centers by operator
  const fallbackCenter: Record<string, { center: LatLng; radiusKm: number }> = {
    "A1-BG": { center: { lat: 42.6977, lng: 23.3219 }, radiusKm: 12 }, // Sofia
    "Yettel-BG": { center: { lat: 42.6977, lng: 23.3219 }, radiusKm: 12 }, // Sofia
    "Vivacom-BG": { center: { lat: 42.6977, lng: 23.3219 }, radiusKm: 12 }, // Sofia
  };
  const op = (params.operator as string) || "A1-BG";
  const fallback = fallbackCenter[op] ?? fallbackCenter["A1-BG"];
  const center = params.center ?? fallback.center;
  const radius = params.radiusKm ?? fallback.radiusKm;
  return bboxFromCenterRadius(center, radius);
}

function ringPlacements(center: LatLng, rng: RNG, count: number, bbox: BBox): LatLng[] {
  // Place towers roughly evenly but with jitter; fallback to bbox uniform when count small
  const pts: LatLng[] = [];
  if (count <= 6) {
    for (let i = 0; i < count; i++) pts.push(randomPointInBBox(bbox, rng.random));
    return pts;
  }
  const rings = Math.max(2, Math.round(Math.sqrt(count) / 2));
  const perRing = Math.ceil(count / rings);
  const maxRadiusKm = 0.5 * Math.max(Math.abs(bbox.maxLat - bbox.minLat), Math.abs(bbox.maxLng - bbox.minLng)) * 111;
  let placed = 0;
  for (let r = 1; r <= rings && placed < count; r++) {
    const radiusKm = (r / (rings + 1)) * maxRadiusKm;
    const n = Math.min(perRing, count - placed);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * 2 * Math.PI + rng.float(-0.2, 0.2);
      const jitter = rng.float(-200, 200);
      const p = offsetMeters(center, Math.cos(ang) * radiusKm * 1000 + jitter, Math.sin(ang) * radiusKm * 1000 + jitter);
      pts.push(p);
    }
    placed += n;
  }
  // If still short, fill uniformly
  while (pts.length < count) pts.push(randomPointInBBox(bbox, rng.random));
  return pts;
}

function sectorCount(rng: RNG) {
  const r = rng.random();
  if (r < 0.15) return 1;
  if (r < 0.25) return 2;
  if (r < 0.9) return 3;
  return 4; // occasionally 4 sectors
}

function pickBand(preset: OperatorPreset, tech: RadioTech, rng: RNG) {
  const bands = preset.bands.filter((b) => b.tech === tech);
  return bands.length ? rng.pick(bands) : undefined;
}

function randomChannel(band: ReturnType<typeof pickBand>, rng: RNG) {
  if (!band) return {} as any;
  if (band.arfcnRange) return { arfcn: rng.int(band.arfcnRange[0], band.arfcnRange[1] + 1) };
  if (band.uarfcnRange) return { uarfcn: rng.int(band.uarfcnRange[0], band.uarfcnRange[1] + 1) };
  if (band.earfcnRange) return { earfcn: rng.int(band.earfcnRange[0], band.earfcnRange[1] + 1) };
  if (band.nrarfcnRange) return { nrarfcn: rng.int(band.nrarfcnRange[0], band.nrarfcnRange[1] + 1) };
  return {} as any;
}

function makeCellsForSector(preset: OperatorPreset, sectorAzimuth: number, rng: RNG): Cell[] {
  const cells: Cell[] = [];
  // Probability per tech existence on tower
  const hasGSM = rng.bool(0.35);
  const hasUMTS = rng.bool(0.35);
  const hasLTE = rng.bool(0.95);
  const hasNR = rng.bool(0.6);

  if (hasGSM) {
    const band = pickBand(preset, "GSM", rng);
    cells.push({ tech: "GSM", band: band?.band ?? "GSM", sectorAzimuth, beamwidth: DEFAULT_BEAMWIDTH, ...randomChannel(band, rng) });
  }
  if (hasUMTS) {
    const band = pickBand(preset, "UMTS", rng);
    cells.push({ tech: "UMTS", band: band?.band ?? "UMTS", sectorAzimuth, beamwidth: DEFAULT_BEAMWIDTH, ...randomChannel(band, rng) });
  }
  if (hasLTE) {
    const band = pickBand(preset, "LTE", rng);
    const pci = rng.int(0, 503); // LTE PCI 0-502 typically
    const eci = rng.int(1, 2 ** 28); // 28-bit ECI space
    cells.push({ tech: "LTE", band: band?.band ?? "LTE", sectorAzimuth, beamwidth: DEFAULT_BEAMWIDTH, pci, eci, ...randomChannel(band, rng) });
  }
  if (hasNR) {
    const band = pickBand(preset, "NR", rng);
    const pci = rng.int(0, 1008); // NR PCI 0-1007
    // Compose NCI as two 32-bit numbers joined to a string to avoid BigInt target requirements
    const part1 = rng.int(1, 0xffffffff);
    const part2 = rng.int(0, 0xffffffff);
    const nci = `${part1.toString(16)}${part2.toString(16).padStart(8, "0")}`;
    cells.push({ tech: "NR", band: band?.band ?? "NR", sectorAzimuth, beamwidth: DEFAULT_BEAMWIDTH, pci, nci, ...randomChannel(band, rng) });
  }
  return cells;
}

export function generateTowers(params: GeneratorParams): Tower[] {
  const operatorCode = params.operator && Operators[params.operator] ? params.operator : defaultOperatorCode;
  const preset = Operators[operatorCode];
  const rng = createRng(`${params.seed}|${operatorCode}|${params.count}|${JSON.stringify(params.center ?? params.bbox ?? {})}`);
  const bbox = chooseBBox(params);
  const center = params.center ?? { lat: (bbox.minLat + bbox.maxLat) / 2, lng: (bbox.minLng + bbox.maxLng) / 2 };
  const points = ringPlacements(center, rng, Math.max(1, params.count), bbox);

  const towers: Tower[] = points.map((pt, idx) => {
    const sectorNum = sectorCount(rng);
    const baseAz = rng.int(0, 360);
    const sectors = Array.from({ length: sectorNum }).map((_, i) => {
      const azimuth = (baseAz + Math.round((360 / sectorNum) * i) + rng.int(-10, 11) + 360) % 360;
      const downtilt = rng.float(0, 8);
      return {
        azimuth,
        beamwidth: DEFAULT_BEAMWIDTH,
        downtilt,
        cells: makeCellsForSector(preset, azimuth, rng),
      };
    });
    const elevationMeters = Math.round(10 + rng.float(0, 40));
    const id = `${operatorCode}-${idx}-${Math.abs(Math.floor(pt.lat * 1e5))}-${Math.abs(Math.floor(pt.lng * 1e5))}`;
    return {
      id,
      operator: operatorCode,
      mcc: preset.mcc,
      mnc: preset.mnc,
      location: pt,
      elevationMeters,
      sectors,
    };
  });

  return towers;
}

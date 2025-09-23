export type RadioTech = "GSM" | "UMTS" | "LTE" | "NR";

export type Band = {
  tech: RadioTech;
  band: string; // e.g., LTE B3, NR n78
  earfcnRange?: [number, number];
  arfcnRange?: [number, number];
  nrarfcnRange?: [number, number];
  uarfcnRange?: [number, number];
  dlFreqMHz?: [number, number];
};

export type OperatorPreset = {
  code: string; // e.g., "MNO-A"
  name: string;
  mcc: string; // mobile country code
  mnc: string; // mobile network code
  bands: Band[];
  tacRange?: [number, number]; // LTE/NR TAC plausible range
  lacRange?: [number, number]; // GSM/UMTS LAC range
};

export const Operators: Record<string, OperatorPreset> = {
  "A1-BG": {
    code: "A1-BG",
    name: "A1 Bulgaria",
    mcc: "284",
    mnc: "01",
    bands: [
      { tech: "GSM", band: "GSM 900", arfcnRange: [1, 124], dlFreqMHz: [935, 960] },
      { tech: "UMTS", band: "Band I (2100)", uarfcnRange: [10562, 10838], dlFreqMHz: [2110, 2170] },
      { tech: "UMTS", band: "Band VIII (900)", uarfcnRange: [2937, 3088], dlFreqMHz: [925, 960] },
      { tech: "LTE", band: "B3 (1800)", earfcnRange: [1200, 1949], dlFreqMHz: [1805, 1880] },
      { tech: "LTE", band: "B1 (2100)", earfcnRange: [0, 599], dlFreqMHz: [2110, 2170] },
      { tech: "LTE", band: "B7 (2600)", earfcnRange: [2750, 3449], dlFreqMHz: [2620, 2690] },
      { tech: "LTE", band: "B20 (800)", earfcnRange: [6150, 6449], dlFreqMHz: [791, 821] },
      { tech: "NR", band: "n78 (3.5GHz)", nrarfcnRange: [620000, 680000], dlFreqMHz: [3300, 3800] },
      { tech: "NR", band: "n1 (2100)", nrarfcnRange: [422000, 434000], dlFreqMHz: [2110, 2170] },
      { tech: "NR", band: "n28 (700)", nrarfcnRange: [151600, 160600], dlFreqMHz: [703, 748] },
    ],
    tacRange: [10000, 65000],
    lacRange: [1, 65535],
  },
  "Yettel-BG": {
    code: "Yettel-BG",
    name: "Yettel Bulgaria",
    mcc: "284",
    mnc: "10",
    bands: [
      { tech: "GSM", band: "GSM 900", arfcnRange: [1, 124], dlFreqMHz: [935, 960] },
      { tech: "UMTS", band: "Band I (2100)", uarfcnRange: [10562, 10838], dlFreqMHz: [2110, 2170] },
      { tech: "UMTS", band: "Band VIII (900)", uarfcnRange: [2937, 3088], dlFreqMHz: [925, 960] },
      { tech: "LTE", band: "B3 (1800)", earfcnRange: [1200, 1949], dlFreqMHz: [1805, 1880] },
      { tech: "LTE", band: "B1 (2100)", earfcnRange: [0, 599], dlFreqMHz: [2110, 2170] },
      { tech: "LTE", band: "B7 (2600)", earfcnRange: [2750, 3449], dlFreqMHz: [2620, 2690] },
      { tech: "LTE", band: "B20 (800)", earfcnRange: [6150, 6449], dlFreqMHz: [791, 821] },
      { tech: "NR", band: "n78 (3.5GHz)", nrarfcnRange: [620000, 680000], dlFreqMHz: [3300, 3800] },
      { tech: "NR", band: "n1 (2100)", nrarfcnRange: [422000, 434000], dlFreqMHz: [2110, 2170] },
      { tech: "NR", band: "n28 (700)", nrarfcnRange: [151600, 160600], dlFreqMHz: [703, 748] },
    ],
    tacRange: [10000, 65000],
    lacRange: [1, 65535],
  },
  "Vivacom-BG": {
    code: "Vivacom-BG",
    name: "Vivacom Bulgaria",
    mcc: "284",
    mnc: "03",
    bands: [
      { tech: "GSM", band: "GSM 900", arfcnRange: [1, 124], dlFreqMHz: [935, 960] },
      { tech: "UMTS", band: "Band I (2100)", uarfcnRange: [10562, 10838], dlFreqMHz: [2110, 2170] },
      { tech: "UMTS", band: "Band VIII (900)", uarfcnRange: [2937, 3088], dlFreqMHz: [925, 960] },
      { tech: "LTE", band: "B3 (1800)", earfcnRange: [1200, 1949], dlFreqMHz: [1805, 1880] },
      { tech: "LTE", band: "B1 (2100)", earfcnRange: [0, 599], dlFreqMHz: [2110, 2170] },
      { tech: "LTE", band: "B7 (2600)", earfcnRange: [2750, 3449], dlFreqMHz: [2620, 2690] },
      { tech: "LTE", band: "B20 (800)", earfcnRange: [6150, 6449], dlFreqMHz: [791, 821] },
      { tech: "NR", band: "n78 (3.5GHz)", nrarfcnRange: [620000, 680000], dlFreqMHz: [3300, 3800] },
      { tech: "NR", band: "n1 (2100)", nrarfcnRange: [422000, 434000], dlFreqMHz: [2110, 2170] },
      { tech: "NR", band: "n28 (700)", nrarfcnRange: [151600, 160600], dlFreqMHz: [703, 748] },
    ],
    tacRange: [10000, 65000],
    lacRange: [1, 65535],
  },
};

export const defaultOperatorCode = "A1-BG";

import { NextRequest } from "next/server";
import { generateTowers } from "@/lib/cellular-generator";
import { Operators, defaultOperatorCode } from "@/lib/cellular-presets";

function parseBool(v: string | null): boolean | undefined {
  if (v == null) return undefined;
  const s = v.toLowerCase();
  if (["1", "true", "yes", "on"].includes(s)) return true;
  if (["0", "false", "no", "off"].includes(s)) return false;
  return undefined;
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const qp = url.searchParams;

  const operator = qp.get("operator") || defaultOperatorCode;
  if (!Operators[operator]) {
    return new Response(JSON.stringify({ error: `Unknown operator: ${operator}` }), { status: 400 });
  }

  const seed = qp.get("seed") || "default-seed";
  const countParam = qp.get("count");
  const count = Math.max(1, Math.min(500, countParam ? parseInt(countParam, 10) : 30));

  // region options: center+radius or bbox
  const lat = qp.get("lat");
  const lng = qp.get("lng");
  const radius = qp.get("radiusKm");
  const bbox = qp.get("bbox"); // minLat,minLng,maxLat,maxLng

  let center: { lat: number; lng: number } | undefined;
  let radiusKm: number | undefined;
  let bboxObj: { minLat: number; minLng: number; maxLat: number; maxLng: number } | undefined;

  if (bbox) {
    const parts = bbox.split(",").map((x) => parseFloat(x));
    if (parts.length === 4 && parts.every((n) => Number.isFinite(n))) {
      bboxObj = { minLat: parts[0], minLng: parts[1], maxLat: parts[2], maxLng: parts[3] };
    } else {
      return new Response(JSON.stringify({ error: "Invalid bbox. Use minLat,minLng,maxLat,maxLng" }), { status: 400 });
    }
  } else if (lat != null && lng != null) {
    const plat = parseFloat(lat);
    const plng = parseFloat(lng);
    if (!Number.isFinite(plat) || !Number.isFinite(plng)) {
      return new Response(JSON.stringify({ error: "Invalid lat/lng" }), { status: 400 });
    }
    center = { lat: plat, lng: plng };
    radiusKm = radius ? Math.max(0.1, Math.min(100, parseFloat(radius))) : 10;
  }

  const towers = generateTowers({ operator, seed, count, center, radiusKm, bbox: bboxObj });

  return new Response(JSON.stringify({ operator, seed, count: towers.length, towers }), {
    headers: { "content-type": "application/json" },
  });
}

# Annie

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Fake towers API

A deterministic, seed-based API to generate realistic-looking towers, sectors, and cells for a given mobile operator. No database required.

- Route: `GET /api/fake-towers`
- Query params:
  - `operator` (optional): operator code. Defaults to `A1-BG`. Supported: `A1-BG`, `Yettel-BG`, `Vivacom-BG`.
  - `seed` (optional): any string. Same inputs yield identical outputs.
  - `count` (optional): approximate number of towers (1–500, default 30).
  - Region of operation (choose one):
    - `lat`, `lng`, `radiusKm` (optional, defaults to 10–12 km depending on operator)
    - `bbox` as `minLat,minLng,maxLat,maxLng`

### Examples

Generate 50 towers near London, deterministic per-seed:

```text
/api/fake-towers?operator=MNO-A&seed=london-seed&lat=51.5074&lng=-0.1278&radiusKm=8&count=50
```

Generate by bounding box:

```text
/api/fake-towers?seed=box1&bbox=51.48,-0.2,51.54,-0.05&count=25
```

Generate around Sofia for A1 Bulgaria (default region if omitted):

```text
/api/fake-towers?operator=A1-BG&seed=sofia-seed&count=40
```

Generate around Sofia for Yettel Bulgaria:

```text
/api/fake-towers?operator=Yettel-BG&seed=sofia-yettel&count=40
```

Generate around Sofia for Vivacom Bulgaria:

```text
/api/fake-towers?operator=Vivacom-BG&seed=sofia-vivacom&count=40
```

Response shape:

```json
{
 "operator": "MNO-A",
 "seed": "london-seed",
 "count": 50,
 "towers": [
  {
   "id": "MNO-A-0-515074-12780",
   "operator": "MNO-A",
   "mcc": "310",
   "mnc": "260",
   "location": { "lat": 51.5, "lng": -0.12 },
   "elevationMeters": 28,
   "sectors": [
    { "azimuth": 0, "beamwidth": 65, "downtilt": 5.1, "cells": [] }
   ]
  }
 ]
}
```

See:

- Generator logic: `src/lib/cellular-generator.ts`
- Operator presets: `src/lib/cellular-presets.ts`
- PRNG: `src/lib/prng.ts`

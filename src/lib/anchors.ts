import type { LatLng } from "@/lib/geo";

export type AnchorTower = {
  operator: string; // operator code
  id: string;
  location: LatLng;
  sectors?: number;
};

// Minimal sample anchors (replace with real anchors for your region as needed)
export const Anchors: AnchorTower[] = [
  // (Previously-London anchors removed)
  // Sofia anchors for A1 Bulgaria
  { operator: "A1-BG", id: "A1-SOF-1", location: { lat: 42.6975, lng: 23.3210 }, sectors: 3 }, // Center
  { operator: "A1-BG", id: "A1-SOF-2", location: { lat: 42.6625, lng: 23.3715 }, sectors: 3 }, // Mladost
  { operator: "A1-BG", id: "A1-SOF-3", location: { lat: 42.6960, lng: 23.3400 }, sectors: 3 }, // Serdika
  { operator: "A1-BG", id: "A1-SOF-4", location: { lat: 42.6750, lng: 23.2920 }, sectors: 3 }, // Lyulin
  { operator: "A1-BG", id: "A1-SOF-5", location: { lat: 42.7040, lng: 23.3460 }, sectors: 3 }, // Oborishte
  // Sofia anchors for Yettel Bulgaria
  { operator: "Yettel-BG", id: "YT-SOF-1", location: { lat: 42.6900, lng: 23.3190 }, sectors: 3 },
  { operator: "Yettel-BG", id: "YT-SOF-2", location: { lat: 42.6660, lng: 23.3500 }, sectors: 3 },
  { operator: "Yettel-BG", id: "YT-SOF-3", location: { lat: 42.7100, lng: 23.3300 }, sectors: 3 },
  // Sofia anchors for Vivacom Bulgaria
  { operator: "Vivacom-BG", id: "VV-SOF-1", location: { lat: 42.6950, lng: 23.3250 }, sectors: 3 },
  { operator: "Vivacom-BG", id: "VV-SOF-2", location: { lat: 42.6800, lng: 23.3050 }, sectors: 3 },
  { operator: "Vivacom-BG", id: "VV-SOF-3", location: { lat: 42.7050, lng: 23.3550 }, sectors: 3 },
];

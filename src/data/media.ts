import rawManifest from "./media-manifest.json";

export type MediaCategory =
  | "hero"
  | "founder"
  | "interior"
  | "equipment"
  | "training"
  | "members"
  | "events"
  | "branding";

export interface MediaAsset {
  key: string;
  webp: string;
  avif: string;
  png?: string;
  width: number;
  height: number;
  alt: string;
  category: MediaCategory;
  verifiedOfficialAsset: boolean;
}

const manifest = rawManifest as Record<string, Omit<MediaAsset, "key">>;

export function getMediaAsset(key: string): MediaAsset {
  const entry = manifest[key];
  if (!entry) {
    throw new Error(`Missing verified Arokiya media asset: ${key}`);
  }
  return { key, ...entry };
}

export function getMediaByCategory(category: MediaCategory): MediaAsset[] {
  return Object.entries(manifest)
    .filter(([, entry]) => entry.category === category)
    .map(([key, entry]) => ({ key, ...entry }));
}

export function getAllMediaAssets(): MediaAsset[] {
  return Object.entries(manifest).map(([key, entry]) => ({ key, ...entry }));
}

export interface PendingMediaSlot {
  id: string;
  folder: string;
  label: string;
  purpose: string;
  requestedFrom: string;
}

/**
 * Explicitly tracks authentic media slots awaiting owner-provided originals.
 * Stock or AI-generated imagery is never substituted for Arokiya photography.
 */
export const PENDING_MEDIA_SLOTS: PendingMediaSlot[] = [
  {
    id: "female-batch-sessions",
    folder: "public/images/arokiya/training/",
    label: "Dedicated Female Batch Session Photos",
    purpose: "Authentic women's training floor photography (owner-approved).",
    requestedFrom: "L. Abdul Rahim / @arokiyaabdul",
  },
  {
    id: "upcoming-ac-branch",
    folder: "public/images/arokiya/events/",
    label: "Upcoming AC Unisex Branch Preview",
    purpose: "Construction progress & architectural renders once approved for release.",
    requestedFrom: "L. Abdul Rahim / @arokiyaabdul",
  },
  {
    id: "archive-1999",
    folder: "public/images/arokiya/founder/",
    label: "1999 Founding Era Archive",
    purpose: "Historical Arokiya photographs from early Mettupalayam years.",
    requestedFrom: "L. Abdul Rahim",
  },
  {
    id: "training-reels",
    folder: "public/videos/arokiya/hero/",
    label: "Hero & Training Reel MP4/WebM Clips",
    purpose: "Authorized @arokiyaabdul training clips and studio walkthroughs.",
    requestedFrom: "L. Abdul Rahim / @arokiyaabdul",
  },
];

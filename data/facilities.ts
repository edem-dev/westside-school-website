import type { AccentTone } from "@/lib/tone";
import type { PageHeaderContent } from "@/data/types";

export type FacilityFeature = {
  title: string;
  body: string;
  tone: AccentTone;
};

export const facilitiesHeader: PageHeaderContent = {
  badge: "Facilities and safety",
  title: "A safe place to learn",
  description: "Space to learn and play, with safety at the centre.",
};

export const facilitiesPhotoLabel = "Campus photo";

export const facilityFeatures: FacilityFeature[] = [
  { title: "Classrooms", body: "[One line about this.]", tone: "pink" },
  { title: "Playground", body: "[One line about this.]", tone: "yellow" },
  {
    title: "CCTV monitoring",
    body: "[One line about this.]",
    tone: "lilac",
  },
  { title: "Secure entry", body: "[One line about this.]", tone: "pale" },
  {
    title: "School transport",
    body: "[One line about this.]",
    tone: "pink",
  },
  { title: "Library", body: "[One line about this.]", tone: "yellow" },
];

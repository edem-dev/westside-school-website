import type { LinkContent, PageHeaderContent } from "@/data/types";

export type GalleryPhoto = {
  ratio: string;
};

export const galleryHeader: PageHeaderContent = {
  badge: "Gallery",
  title: "Moments at Westside",
  description: "Photos from classrooms, sports days and celebrations.",
};

export const galleryFilters: string[] = [
  "All",
  "Classroom",
  "Sports",
  "Events",
  "Graduation",
];

export const galleryPhotos: GalleryPhoto[] = [
  { ratio: "1 / 1" },
  { ratio: "4 / 5" },
  { ratio: "1 / 1" },
  { ratio: "4 / 5" },
  { ratio: "4 / 5" },
  { ratio: "1 / 1" },
  { ratio: "4 / 5" },
  { ratio: "1 / 1" },
];

export const galleryLoadMore: LinkContent = { label: "Load more", href: "#" };

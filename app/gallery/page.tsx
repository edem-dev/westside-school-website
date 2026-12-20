import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from classrooms, sports days and celebrations at Westside School.",
};

export default function Gallery() {
  return <GalleryPage />;
}

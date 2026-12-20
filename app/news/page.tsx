import type { Metadata } from "next";
import { NewsPage } from "@/components/pages/NewsPage";

export const metadata: Metadata = {
  title: "News",
  description: "Announcements and news from Westside School.",
};

export default function News() {
  return <NewsPage />;
}

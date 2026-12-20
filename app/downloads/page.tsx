import type { Metadata } from "next";
import { DownloadsPage } from "@/components/pages/DownloadsPage";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Forms and documents for Westside School families.",
};

export default function Downloads() {
  return <DownloadsPage />;
}

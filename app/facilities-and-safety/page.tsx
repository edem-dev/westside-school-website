import type { Metadata } from "next";
import { FacilitiesPage } from "@/components/pages/FacilitiesPage";

export const metadata: Metadata = {
  title: "Facilities and Safety",
  description: "Facilities and safety at Westside School.",
};

export default function FacilitiesAndSafety() {
  return <FacilitiesPage />;
}

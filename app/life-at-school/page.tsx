import type { Metadata } from "next";
import { LifeAtSchoolPage } from "@/components/pages/LifeAtSchoolPage";

export const metadata: Metadata = {
  title: "Life at School",
  description:
    "Clubs, sports, trips and everyday moments at Westside School.",
};

export default function LifeAtSchool() {
  return <LifeAtSchoolPage />;
}

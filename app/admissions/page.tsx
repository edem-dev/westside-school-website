import type { Metadata } from "next";
import { AdmissionsPage } from "@/components/pages/AdmissionsPage";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Apply to Westside School from Kindergarten to High School. See how to apply, key dates and what to bring.",
};

export default function Admissions() {
  return <AdmissionsPage />;
}

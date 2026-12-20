import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/CareersPage";

export const metadata: Metadata = {
  title: "Careers",
  description: "Teaching and staff vacancies at Westside School.",
};

export default function Careers() {
  return <CareersPage />;
}

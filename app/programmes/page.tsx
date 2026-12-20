import type { Metadata } from "next";
import { ProgrammesPage } from "@/components/pages/ProgrammesPage";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Kindergarten, Primary, Junior High and High School programmes at Westside School.",
};

export default function Programmes() {
  return <ProgrammesPage />;
}

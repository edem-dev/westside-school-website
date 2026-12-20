import type { Metadata } from "next";
import { StaffPage } from "@/components/pages/StaffPage";

export const metadata: Metadata = {
  title: "Our Staff",
  description: "Meet the teachers and administrators behind Westside School.",
};

export default function Staff() {
  return <StaffPage />;
}

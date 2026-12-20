import type { Metadata } from "next";
import { PoliciesPage } from "@/components/pages/PoliciesPage";

export const metadata: Metadata = {
  title: "Policies",
  description: "School policies at Westside School.",
};

export default function Policies() {
  return <PoliciesPage />;
}

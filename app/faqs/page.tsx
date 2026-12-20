import type { Metadata } from "next";
import { FaqsPage } from "@/components/pages/FaqsPage";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about admissions, fees, safety and school life at Westside School.",
};

export default function Faqs() {
  return <FaqsPage />;
}

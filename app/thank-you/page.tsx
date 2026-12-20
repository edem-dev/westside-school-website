import type { Metadata } from "next";
import { ThankYouPage } from "@/components/pages/ThankYouPage";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for contacting Westside School.",
};

export default function ThankYou() {
  return <ThankYouPage />;
}

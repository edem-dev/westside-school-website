import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Westside School — our mission, vision, values and founders.",
};

export default function About() {
  return <AboutPage />;
}

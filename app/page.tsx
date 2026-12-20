import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Westside School | Where every young talent grows" },
  description:
    "Westside School — where every young talent grows. Kindergarten to High School, one school family. Admissions are now open; book a school tour.",
};

export default function Home() {
  return <HomePage />;
}

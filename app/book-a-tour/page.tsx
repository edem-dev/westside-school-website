import type { Metadata } from "next";
import { BookTourPage } from "@/components/pages/BookTourPage";

export const metadata: Metadata = {
  title: "Book a Tour",
  description: "Book a tour of Westside School and see the campus in person.",
};

export default function BookTour() {
  return <BookTourPage />;
}

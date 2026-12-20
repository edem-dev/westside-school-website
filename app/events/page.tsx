import type { Metadata } from "next";
import { EventsPage } from "@/components/pages/EventsPage";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming events and term dates at Westside School.",
};

export default function Events() {
  return <EventsPage />;
}

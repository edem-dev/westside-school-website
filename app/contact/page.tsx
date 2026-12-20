import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Westside School — phone, email, address, office hours and a message form.",
};

export default function Contact() {
  return <ContactPage />;
}

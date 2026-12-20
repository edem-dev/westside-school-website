import type { Metadata } from "next";
import { NotFoundPage } from "@/components/pages/NotFoundPage";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you’re looking for isn’t here. Let’s get you back on track.",
};

export default function NotFound() {
  return <NotFoundPage />;
}

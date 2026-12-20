import type { LinkContent } from "@/data/types";

export type ThankYouContent = {
  title: string;
  description: string;
  primaryCta: LinkContent;
  secondaryCta: LinkContent;
};

export const thankYouContent: ThankYouContent = {
  title: "Thank you!",
  description:
    "We’ve received your message and will reply within [X] working days.",
  primaryCta: { label: "Back to home", href: "/" },
  secondaryCta: { label: "Browse programmes", href: "/programmes" },
};

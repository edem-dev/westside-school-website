import type { LinkContent } from "@/data/types";

export type NotFoundContent = {
  code: string;
  title: string;
  description: string;
  primaryCta: LinkContent;
  secondaryCta: LinkContent;
};

export const notFoundContent: NotFoundContent = {
  code: "404",
  title: "This page wandered off",
  description:
    "The page you’re looking for isn’t here. Let’s get you back on track.",
  primaryCta: { label: "Back to home", href: "/" },
  secondaryCta: { label: "Contact us", href: "/contact" },
};

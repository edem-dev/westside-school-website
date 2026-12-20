import type { AccentTone } from "@/lib/tone";
import type { CtaBandContent, LinkContent } from "@/data/types";

export type HomeHeroContent = {
  badge: string;
  titleLines: string[];
  titleHighlight: string;
  description: string;
  primaryCta: LinkContent;
  secondaryCta: LinkContent;
  avatars: AccentTone[];
  proofTitle: string;
  proofText: string;
  photo: {
    src: string;
    alt: string;
  };
  stickers: {
    kToHs: string;
    campus: string;
    openDay: string;
  };
};

export type Announcement = {
  tag: string;
  title: string;
  body: string;
  meta: string;
  tone: AccentTone;
};

export type AnnouncementsSectionContent = {
  badge: string;
  title: string;
  action: LinkContent;
  items: Announcement[];
};

export type FaqSectionContent = {
  badge: string;
  title: string;
  description: string;
  action: LinkContent;
};

export const homeHero: HomeHeroContent = {
  badge: "Admissions now open",
  titleLines: ["Where every", "young talent"],
  titleHighlight: "grows",
  description: "We make it a place where every child is a star.",
  primaryCta: { label: "Book a school tour", href: "/book-a-tour" },
  secondaryCta: { label: "Start admission enquiry", href: "/admissions" },
  avatars: ["pink", "pale", "yellow", "lilac"],
  proofTitle: "Loved by Westside families",
  proofText: "Kindergarten to High School, one school family.",
  photo: {
    src: "/westside-compound.jpeg",
    alt: "Westside School pupils and staff gathered on the school compound",
  },
  stickers: {
    kToHs: "K to HS",
    campus: "Safe, caring campus",
    openDay: "Open day: [DATE]",
  },
};

export const marqueeItems: string[] = [
  "Kindergarten",
  "Primary",
  "Junior High",
  "High School",
];

export const homeAnnouncementsSection: AnnouncementsSectionContent = {
  badge: "Announcements",
  title: "What’s happening at Westside",
  action: { label: "View all news", href: "/news" },
  items: [
    {
      tag: "Admissions",
      title: "Admissions are now open",
      body: "One or two lines summarising the announcement.",
      meta: "[DATE] · Read more",
      tone: "pink",
    },
    {
      tag: "Events",
      title: "Open day for new families",
      body: "One or two lines summarising the announcement.",
      meta: "[DATE] · Read more",
      tone: "yellow",
    },
    {
      tag: "Notice",
      title: "Term dates and reminders",
      body: "One or two lines summarising the announcement.",
      meta: "[DATE] · Read more",
      tone: "lilac",
    },
  ],
};

export const homeFaqSection: FaqSectionContent = {
  badge: "FAQs",
  title: "Questions parents ask",
  description: "Can’t find your answer? Our office is happy to help.",
  action: { label: "See all FAQs", href: "/faqs" },
};

export const homeCta: CtaBandContent = {
  title: "Come and see Westside for yourself",
  description: "Book a tour and meet our teachers.",
  cta: { label: "Book a school tour", href: "/book-a-tour" },
};

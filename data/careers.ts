import type { AccentTone } from "@/lib/tone";
import type { LinkContent, PageHeaderContent } from "@/data/types";

export type Vacancy = {
  tag: string;
  title: string;
  meta: string;
  tone: AccentTone;
};

export const careersHeader: PageHeaderContent = {
  badge: "Careers",
  title: "Teach at Westside",
  description: "Join a team that helps every child shine.",
};

export const vacancies: Vacancy[] = [
  {
    tag: "[Full time]",
    title: "[Job title]",
    meta: "[Department] · Apply by [DATE]",
    tone: "pink",
  },
  {
    tag: "[Full time]",
    title: "[Job title]",
    meta: "[Department] · Apply by [DATE]",
    tone: "yellow",
  },
  {
    tag: "[Full time]",
    title: "[Job title]",
    meta: "[Department] · Apply by [DATE]",
    tone: "lilac",
  },
];

export const vacancyApply: LinkContent = { label: "Apply", href: "/contact" };

export const careersCv: {
  title: string;
  description: string;
  cta: LinkContent;
} = {
  title: "No open role for you?",
  description: "Send us your CV and we will keep it on file.",
  cta: { label: "Send your CV", href: "/contact" },
};

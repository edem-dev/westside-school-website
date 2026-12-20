import type { AccentTone } from "@/lib/tone";
import type { PageHeaderContent } from "@/data/types";

export type ValueCard = {
  title: string;
  body: string;
  tone: AccentTone;
};

export type Founder = {
  name: string;
  meta: string;
};

export const aboutHero: PageHeaderContent = {
  badge: "About us",
  title: "A school that grows every child",
  description:
    "[Two or three lines about Westside School: when it started, who it serves and what it stands for.]",
};

export const aboutValues: { title: string; items: ValueCard[] } = {
  title: "What we stand for",
  items: [
    {
      title: "Our mission",
      body: "[One or two clear sentences about our mission.]",
      tone: "pink",
    },
    {
      title: "Our vision",
      body: "[One or two clear sentences about our vision.]",
      tone: "yellow",
    },
    {
      title: "Our values",
      body: "[One or two clear sentences about our values.]",
      tone: "lilac",
    },
  ],
};

export const aboutFounders: { badge: string; title: string; items: Founder[] } =
  {
    badge: "Founders",
    title: "Meet our founders",
    items: [
      { name: "[Founder name]", meta: "Founder · [Role]" },
      { name: "[Founder name]", meta: "Founder · [Role]" },
      { name: "[Founder name]", meta: "Founder · [Role]" },
    ],
  };

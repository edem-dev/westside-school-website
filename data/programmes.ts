import type { AccentTone } from "@/lib/tone";
import type { PageHeaderContent } from "@/data/types";

export type Programme = {
  title: string;
  body: string;
  ages: string;
  tone: AccentTone;
};

export const programmesHeader: PageHeaderContent = {
  badge: "Programmes",
  title: "Learning for every stage",
  description:
    "Four levels, one school family. Pick a level to see how we teach it.",
};

export const programmes: Programme[] = [
  {
    title: "Kindergarten",
    body: "Play-based learning that builds confidence and curiosity.",
    ages: "Ages [X-Y]",
    tone: "pink",
  },
  {
    title: "Primary",
    body: "Strong foundations in reading, maths, science and creativity.",
    ages: "Ages [X-Y]",
    tone: "yellow",
  },
  {
    title: "Junior High",
    body: "Deeper subjects and steady preparation for the next stage.",
    ages: "Ages [X-Y]",
    tone: "lilac",
  },
  {
    title: "High School",
    body: "Focused study, leadership and a clear path ahead.",
    ages: "Ages [X-Y]",
    tone: "pale",
  },
];

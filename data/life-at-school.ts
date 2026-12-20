import type { AccentTone } from "@/lib/tone";
import type { PageHeaderContent } from "@/data/types";

export type Activity = {
  title: string;
  body: string;
  tone: AccentTone;
};

export const lifeAtSchoolHeader: PageHeaderContent = {
  badge: "Life at school",
  title: "More than the classroom",
  description:
    "Clubs, sports, trips and everyday moments that make Westside special.",
};

export const activities: Activity[] = [
  { title: "Clubs", body: "[One line about clubs.]", tone: "pink" },
  { title: "Sports", body: "[One line about sports.]", tone: "yellow" },
  {
    title: "School trips",
    body: "[One line about school trips.]",
    tone: "lilac",
  },
  {
    title: "Music and arts",
    body: "[One line about music and arts.]",
    tone: "pale",
  },
  {
    title: "Daily routine",
    body: "[One line about daily routine.]",
    tone: "pink",
  },
  {
    title: "Celebrations",
    body: "[One line about celebrations.]",
    tone: "yellow",
  },
];

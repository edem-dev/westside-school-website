import type { AccentTone } from "@/lib/tone";
import type { PageHeaderContent } from "@/data/types";

export type EventItem = {
  day: string;
  month: string;
  title: string;
  meta: string;
  tag: string;
  tone: AccentTone;
};

export type TermCard = {
  title: string;
  body: string;
  tone: AccentTone;
};

export const eventsHeader: PageHeaderContent = {
  badge: "Events",
  title: "What’s coming up",
  description: "Term dates, open days and school celebrations.",
};

export const eventFilters: string[] = [
  "All",
  "Open days",
  "Sports",
  "Concerts",
  "Holidays",
];

export const events: EventItem[] = [
  {
    day: "[DD]",
    month: "[MON]",
    title: "[Event name]",
    meta: "[Time] · [Place]",
    tag: "Open day",
    tone: "pink",
  },
  {
    day: "[DD]",
    month: "[MON]",
    title: "[Event name]",
    meta: "[Time] · [Place]",
    tag: "Sports",
    tone: "yellow",
  },
  {
    day: "[DD]",
    month: "[MON]",
    title: "[Event name]",
    meta: "[Time] · [Place]",
    tag: "Concert",
    tone: "lilac",
  },
  {
    day: "[DD]",
    month: "[MON]",
    title: "[Event name]",
    meta: "[Time] · [Place]",
    tag: "Holiday",
    tone: "pale",
  },
  {
    day: "[DD]",
    month: "[MON]",
    title: "[Event name]",
    meta: "[Time] · [Place]",
    tag: "Open day",
    tone: "pink",
  },
];

export const eventTerms: TermCard[] = [
  { title: "Term 1", body: "[DATE] to [DATE]", tone: "pink" },
  { title: "Term 2", body: "[DATE] to [DATE]", tone: "yellow" },
  { title: "Term 3", body: "[DATE] to [DATE]", tone: "lilac" },
];

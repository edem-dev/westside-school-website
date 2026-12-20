import type { AccentTone } from "@/lib/tone";
import type { FormContent, PageHeaderContent } from "@/data/types";

export type TourStep = {
  title: string;
  body: string;
  tone: AccentTone;
};

export const tourHeader: PageHeaderContent = {
  badge: "Book a tour",
  title: "See Westside in person",
  description: "Walk the campus, meet our teachers and ask anything.",
};

export const tourSteps: TourStep[] = [
  {
    title: "1. Choose a day",
    body: "Pick a date and time that suits you.",
    tone: "pink",
  },
  {
    title: "2. Visit the school",
    body: "We show you classrooms and facilities.",
    tone: "yellow",
  },
  {
    title: "3. Ask questions",
    body: "Talk to our team about the right level.",
    tone: "lilac",
  },
];

export const tourForm: FormContent = {
  title: "Book your tour",
  submitLabel: "Book a tour",
  fields: [
    {
      name: "parentName",
      label: "Parent name",
      placeholder: "Full name",
      autoComplete: "name",
    },
    {
      name: "phone",
      label: "Phone",
      placeholder: "+233",
      type: "tel",
      autoComplete: "tel",
    },
    {
      name: "level",
      label: "Child’s level",
      placeholder: "e.g. Primary",
    },
    {
      name: "date",
      label: "Preferred date",
      placeholder: "[DATE]",
    },
  ],
};

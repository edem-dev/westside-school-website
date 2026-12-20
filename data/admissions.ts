import type { AccentTone } from "@/lib/tone";
import type {
  FormContent,
  LinkContent,
  PageHeaderContent,
} from "@/data/types";

export type AdmissionsHeroContent = PageHeaderContent & {
  tags: { label: string; tone: AccentTone }[];
};

export type AdmissionStep = {
  number: string;
  title: string;
  body: string;
};

export type KeyDateRow = {
  label: string;
  value: string;
};

export const admissionsHero: AdmissionsHeroContent = {
  badge: "Admissions now open",
  title: "Joining Westside is simple",
  description: "Apply for any level, from Kindergarten to High School.",
  tags: [
    { label: "Kindergarten", tone: "pink" },
    { label: "Primary", tone: "yellow" },
    { label: "Junior High", tone: "lilac" },
    { label: "High School", tone: "pale" },
  ],
};

export const admissionsForm: FormContent = {
  title: "Start an admission enquiry",
  submitLabel: "Send enquiry",
  fields: [
    {
      name: "parentName",
      label: "Parent or guardian name",
      placeholder: "Your full name",
      autoComplete: "name",
    },
    {
      name: "phone",
      label: "Phone number",
      placeholder: "+233",
      type: "tel",
      autoComplete: "tel",
    },
    {
      name: "email",
      label: "Email",
      placeholder: "you@email.com",
      type: "email",
      autoComplete: "email",
    },
    {
      name: "level",
      label: "Level of interest",
      placeholder: "e.g. Primary",
    },
  ],
};

export const admissionsSteps: { title: string; items: AdmissionStep[] } = {
  title: "How to apply",
  items: [
    { number: "1", title: "Enquire", body: "Fill in the enquiry form." },
    {
      number: "2",
      title: "Book a tour",
      body: "Visit the school and meet us.",
    },
    {
      number: "3",
      title: "Submit documents",
      body: "Send the required forms.",
    },
    {
      number: "4",
      title: "Welcome day",
      body: "Meet your class and teacher.",
    },
  ],
};

export const admissionsKeyDates: { title: string; rows: KeyDateRow[] } = {
  title: "Key dates",
  rows: [
    { label: "Applications open", value: "[DATE]" },
    { label: "Entrance assessments", value: "[DATE]" },
    { label: "First day of term", value: "[DATE]" },
  ],
};

export const admissionsBring: {
  title: string;
  items: string[];
  cta: LinkContent;
} = {
  title: "What to bring",
  items: ["Birth certificate", "Previous school report", "Passport photograph"],
  cta: { label: "Download admission form", href: "/downloads" },
};

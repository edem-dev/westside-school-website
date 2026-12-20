import type { AccentTone } from "@/lib/tone";
import type { FormContent, PageHeaderContent } from "@/data/types";

export type ContactInfo = {
  title: string;
  value: string;
  tone: AccentTone;
};

export const contactHeader: PageHeaderContent = {
  badge: "Contact",
  title: "Let’s talk",
  description: "Questions about the school? Send us a message or visit.",
};

export const contactInfo: ContactInfo[] = [
  { title: "Phone", value: "[PHONE NUMBER]", tone: "pink" },
  { title: "Email", value: "[EMAIL ADDRESS]", tone: "yellow" },
  { title: "Address", value: "[SCHOOL ADDRESS]", tone: "lilac" },
  { title: "Office hours", value: "[DAYS AND TIMES]", tone: "pale" },
];

export const contactMapLabel = "Map";

export const contactForm: FormContent = {
  title: "Send a message",
  submitLabel: "Send message",
  fields: [
    {
      name: "name",
      label: "Your name",
      placeholder: "Full name",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email",
      placeholder: "you@email.com",
      type: "email",
      autoComplete: "email",
    },
    {
      name: "message",
      label: "Message",
      placeholder: "How can we help?",
      multiline: true,
    },
  ],
};

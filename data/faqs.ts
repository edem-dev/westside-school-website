import type {
  CtaBandContent,
  FaqItem,
  PageHeaderContent,
} from "@/data/types";

export const homeFaqs: FaqItem[] = [
  {
    question: "How do I apply?",
    answer:
      "Send an admission enquiry, then book a tour. Our office will guide you through the next steps.",
  },
  {
    question: "Which levels does Westside offer?",
    answer: "[Answer goes here in two or three lines.]",
  },
  {
    question: "Can I visit before applying?",
    answer: "[Answer goes here in two or three lines.]",
  },
];

export const faqsHeader: PageHeaderContent = {
  badge: "FAQs",
  title: "Questions, answered",
  description:
    "Find quick answers about admissions, fees, safety and school life.",
};

export const faqFilters: string[] = [
  "All",
  "Admissions",
  "Fees",
  "Safety",
  "Uniform",
];

const placeholderAnswer = "[Answer goes here in two or three lines.]";

export const pageFaqs: FaqItem[] = [
  { question: "How do I apply?", answer: placeholderAnswer },
  { question: "Which levels does Westside offer?", answer: placeholderAnswer },
  { question: "Can I visit before applying?", answer: placeholderAnswer },
  { question: "What are the school hours?", answer: placeholderAnswer },
  { question: "How do I pay school fees?", answer: placeholderAnswer },
  { question: "Is there a uniform?", answer: placeholderAnswer },
  { question: "How do you keep children safe?", answer: placeholderAnswer },
  { question: "How do I contact a teacher?", answer: placeholderAnswer },
];

export const faqsCta: CtaBandContent = {
  title: "Still have a question?",
  description: "Our office is happy to help.",
  cta: { label: "Contact us", href: "/contact" },
};

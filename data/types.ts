export type LinkContent = {
  label: string;
  href: string;
};

export type CtaBandContent = {
  title: string;
  description: string;
  cta: LinkContent;
};

export type FaqItem = {
  question: string;
  answer: string;
};

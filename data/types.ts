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

export type PageHeaderContent = {
  badge: string;
  title: string;
  description: string;
};

export type FormFieldContent = {
  name: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  multiline?: boolean;
};

export type FormContent = {
  title: string;
  fields: FormFieldContent[];
  submitLabel: string;
};

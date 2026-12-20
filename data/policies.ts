import type { AccentTone } from "@/lib/tone";
import type { LinkContent, PageHeaderContent } from "@/data/types";

export type Policy = {
  title: string;
  meta: string;
  tone: AccentTone;
};

export const policiesHeader: PageHeaderContent = {
  badge: "Policies",
  title: "How we run the school",
  description: "Read the policies that protect children and guide families.",
};

export const policies: Policy[] = [
  { title: "Privacy policy", meta: "[Last updated: DATE]", tone: "pink" },
  { title: "Terms of use", meta: "[Last updated: DATE]", tone: "yellow" },
  { title: "Child protection", meta: "[Last updated: DATE]", tone: "lilac" },
  { title: "Admissions policy", meta: "[Last updated: DATE]", tone: "pale" },
  { title: "Code of conduct", meta: "[Last updated: DATE]", tone: "pink" },
  { title: "Fees policy", meta: "[Last updated: DATE]", tone: "yellow" },
];

export const policyAction: LinkContent = { label: "Read policy", href: "#" };

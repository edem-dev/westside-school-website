import type { PageHeaderContent } from "@/data/types";

export type StaffMember = {
  name: string;
  meta: string;
};

export const staffHeader: PageHeaderContent = {
  badge: "Our staff",
  title: "The people behind Westside",
  description:
    "Meet the teachers and administrators who look after every child.",
};

export const staffMembers: StaffMember[] = [
  { name: "[Name]", meta: "[Role] · [Subject]" },
  { name: "[Name]", meta: "[Role] · [Subject]" },
  { name: "[Name]", meta: "[Role] · [Subject]" },
  { name: "[Name]", meta: "[Role] · [Subject]" },
  { name: "[Name]", meta: "[Role] · [Subject]" },
  { name: "[Name]", meta: "[Role] · [Subject]" },
  { name: "[Name]", meta: "[Role] · [Subject]" },
  { name: "[Name]", meta: "[Role] · [Subject]" },
];

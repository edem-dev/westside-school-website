import type { AccentTone } from "@/lib/tone";
import type { LinkContent, PageHeaderContent } from "@/data/types";

export type DocumentItem = {
  title: string;
  meta: string;
  fileType: string;
  tone: AccentTone;
};

export const downloadsHeader: PageHeaderContent = {
  badge: "Downloads",
  title: "Forms and documents",
  description: "Everything you need to apply, plan and stay informed.",
};

export const downloadFilters: string[] = [
  "All",
  "Admissions",
  "Fees",
  "Newsletters",
  "Calendars",
];

export const documentAction: LinkContent = { label: "Download", href: "#" };

export const documents: DocumentItem[] = [
  {
    title: "Prospectus",
    meta: "[Size] · Updated [DATE]",
    fileType: "PDF",
    tone: "pink",
  },
  {
    title: "Admission form",
    meta: "[Size] · Updated [DATE]",
    fileType: "PDF",
    tone: "yellow",
  },
  {
    title: "Fee schedule",
    meta: "[Size] · Updated [DATE]",
    fileType: "PDF",
    tone: "lilac",
  },
  {
    title: "School calendar",
    meta: "[Size] · Updated [DATE]",
    fileType: "PDF",
    tone: "pale",
  },
  {
    title: "Parent handbook",
    meta: "[Size] · Updated [DATE]",
    fileType: "PDF",
    tone: "pink",
  },
  {
    title: "Newsletter",
    meta: "[Size] · Updated [DATE]",
    fileType: "PDF",
    tone: "yellow",
  },
];

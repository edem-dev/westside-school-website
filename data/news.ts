import type { LinkContent, PageHeaderContent } from "@/data/types";

export type NewsItem = {
  tag: string;
  title: string;
  body: string;
  meta: string;
};

export type FeaturedAnnouncementContent = {
  tag: string;
  title: string;
  body: string;
  cta: LinkContent;
};

export const newsHeader: PageHeaderContent = {
  badge: "News",
  title: "Announcements",
  description: "Stay up to date with everything happening at Westside School.",
};

export const newsFilters: string[] = [
  "All",
  "Admissions",
  "Events",
  "Notices",
  "Academics",
];

export const featuredAnnouncement: FeaturedAnnouncementContent = {
  tag: "Featured",
  title: "[Headline of the latest announcement]",
  body: "A short summary of the most important announcement goes here.",
  cta: { label: "Read more", href: "#" },
};

export const newsItems: NewsItem[] = [
  {
    tag: "Admissions",
    title: "[Announcement headline]",
    body: "One or two lines summarising the announcement.",
    meta: "[DATE] · Read more",
  },
  {
    tag: "Events",
    title: "[Announcement headline]",
    body: "One or two lines summarising the announcement.",
    meta: "[DATE] · Read more",
  },
  {
    tag: "Notices",
    title: "[Announcement headline]",
    body: "One or two lines summarising the announcement.",
    meta: "[DATE] · Read more",
  },
  {
    tag: "Academics",
    title: "[Announcement headline]",
    body: "One or two lines summarising the announcement.",
    meta: "[DATE] · Read more",
  },
  {
    tag: "Events",
    title: "[Announcement headline]",
    body: "One or two lines summarising the announcement.",
    meta: "[DATE] · Read more",
  },
  {
    tag: "Notices",
    title: "[Announcement headline]",
    body: "One or two lines summarising the announcement.",
    meta: "[DATE] · Read more",
  },
];

export const newsLoadMore: LinkContent = { label: "Load more", href: "#" };

import { AnnouncementsGrid } from "@/components/sections/AnnouncementsGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { tourCta } from "@/data/ctas";
import { homeFaqs } from "@/data/faqs";
import {
  homeAnnouncementsSection,
  homeFaqSection,
  homeHero,
  marqueeItems,
} from "@/data/home";

export function HomePage() {
  return (
    <main className="flex-1">
      <Hero content={homeHero} />
      <MarqueeStrip items={marqueeItems} />
      <AnnouncementsGrid {...homeAnnouncementsSection} />
      <FaqList {...homeFaqSection} items={homeFaqs} />
      <CtaBand {...tourCta} />
    </main>
  );
}


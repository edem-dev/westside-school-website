import { CtaBand } from "@/components/sections/CtaBand";
import { FoundersGrid } from "@/components/sections/FoundersGrid";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { aboutFounders, aboutHero, aboutValues } from "@/data/about";
import { tourCta } from "@/data/ctas";

export function AboutPage() {
  return (
    <main className="flex-1">
      <section className="pt-10 md:pt-14 lg:pt-16">
        <Container className="grid items-center gap-10 md:gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <Badge>{aboutHero.badge}</Badge>
            <Heading as="h1" className="mt-5 mb-5 text-navy">
              {aboutHero.title}
            </Heading>
            <p className="max-w-copy text-body text-muted">
              {aboutHero.description}
            </p>
          </div>
          <div className="rounded-feature bg-neon p-6 md:p-8">
            <PhotoFrame
              ratio="4 / 3"
              radius={28}
              label="School photo"
              sizes="(min-width: 1024px) 458px, 100vw"
            />
          </div>
        </Container>
      </section>
      <ValuesGrid {...aboutValues} />
      <FoundersGrid {...aboutFounders} />
      <CtaBand {...tourCta} />
    </main>
  );
}

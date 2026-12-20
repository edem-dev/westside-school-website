import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Founder } from "@/data/about";

type FoundersGridProps = {
  badge: string;
  title: string;
  items: Founder[];
};

export function FoundersGrid({ badge, title, items }: FoundersGridProps) {
  return (
    <section className="section-y">
      <Container>
        <div className="mb-9">
          <Badge>{badge}</Badge>
          <Heading as="h2" className="mt-3 text-navy">
            {title}
          </Heading>
        </div>
        <div className="grid gap-x-5 gap-y-8 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <div key={index}>
              <PhotoFrame
                ratio="4 / 5"
                radius="arch-founder"
                label="Founder photo"
                sizes="(min-width: 1024px) 368px, (min-width: 768px) 50vw, 100vw"
              />
              <Heading as="h3" className="mt-3 mb-2">
                {item.name}
              </Heading>
              <p className="text-small text-muted">{item.meta}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

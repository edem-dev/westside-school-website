import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Activity } from "@/data/life-at-school";

type ActivitiesGridProps = {
  items: Activity[];
};

export function ActivitiesGrid({ items }: ActivitiesGridProps) {
  return (
    <Container className="mt-12">
      <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} tone={item.tone}>
            <PhotoFrame
              ratio="16 / 10"
              radius={16}
              label="Photo"
              sizes="(min-width: 1024px) 308px, (min-width: 768px) 50vw, 100vw"
            />
            <Heading as="h3" className="mt-3 mb-2">
              {item.title}
            </Heading>
            <p className="text-small text-navy">{item.body}</p>
          </Card>
        ))}
      </div>
    </Container>
  );
}

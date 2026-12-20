import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { SparkleIcon } from "@/components/ui/Icons";
import type { FacilityFeature } from "@/data/facilities";

type FeaturesGridProps = {
  items: FacilityFeature[];
};

export function FeaturesGrid({ items }: FeaturesGridProps) {
  return (
    <Container className="mt-12">
      <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} tone={item.tone} className="leading-[normal]">
            <Heading as="h3" className="mb-2">
              {item.title}
            </Heading>
            <p className="text-small text-navy">{item.body}</p>
            <SparkleIcon className="inline size-6 align-baseline text-navy" />
          </Card>
        ))}
      </div>
    </Container>
  );
}

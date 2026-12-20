import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { ValueCard } from "@/data/about";

type ValuesGridProps = {
  title: string;
  items: ValueCard[];
};

export function ValuesGrid({ title, items }: ValuesGridProps) {
  return (
    <section className="section-y">
      <Container>
        <Heading as="h2" className="mt-3 mb-9 text-center text-navy">
          {title}
        </Heading>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.title} tone={item.tone}>
              <Heading as="h3" className="mt-3 mb-2">
                {item.title}
              </Heading>
              <p className="text-body text-navy">{item.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

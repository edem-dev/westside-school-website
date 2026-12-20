import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { AdmissionStep } from "@/data/admissions";

type StepsGridProps = {
  title: string;
  items: AdmissionStep[];
};

export function StepsGrid({ title, items }: StepsGridProps) {
  return (
    <section className="section-y">
      <Container>
        <Heading as="h2" className="mt-3 mb-8 text-navy">
          {title}
        </Heading>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {items.map((item) => (
            <Card key={item.number}>
              <span className="grid size-11 place-items-center rounded-pill border-2 border-navy bg-neon text-[16px] font-black text-navy">
                {item.number}
              </span>
              <Heading as="h3" className="mt-3 mb-2">
                {item.title}
              </Heading>
              <p className="text-small text-navy">{item.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

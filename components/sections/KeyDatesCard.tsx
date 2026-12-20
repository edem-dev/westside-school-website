import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { KeyDateRow } from "@/data/admissions";
import type { LinkContent } from "@/data/types";

type KeyDatesCardProps = {
  keyDates: { title: string; rows: KeyDateRow[] };
  bring: { title: string; items: string[]; cta: LinkContent };
};

export function KeyDatesCard({ keyDates, bring }: KeyDatesCardProps) {
  return (
    <section className="section-y">
      <Container className="grid gap-5 md:grid-cols-2 md:gap-6">
        <Card tone="yellow">
          <Heading as="h3" className="mb-2">
            {keyDates.title}
          </Heading>
          <dl>
            {keyDates.rows.map((row) => (
              <div
                key={row.label}
                className="flex justify-between gap-4 border-b-2 border-navy py-3.5 text-[16px] leading-[normal] font-extrabold text-navy"
              >
                <dt>{row.label}</dt>
                <dd className="shrink-0">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <Card tone="lilac">
          <Heading as="h3" className="mb-2">
            {bring.title}
          </Heading>
          <ul>
            {bring.items.map((item) => (
              <li
                key={item}
                className="border-b-2 border-navy py-3.5 text-[16px] leading-[normal] font-extrabold text-navy"
              >
                {item}
              </li>
            ))}
          </ul>
          <Button href={bring.cta.href} variant="outline" className="mt-5">
            {bring.cta.label}
          </Button>
        </Card>
      </Container>
    </section>
  );
}

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { FaqItem } from "@/data/types";
import type { FaqSectionContent } from "@/data/home";
import { FaqAccordion } from "./FaqAccordion";

type FaqListProps = FaqSectionContent & {
  items: FaqItem[];
};

export function FaqList({
  badge,
  title,
  description,
  action,
  items,
}: FaqListProps) {
  return (
    <section className="section-y">
      <Container className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-10 lg:gap-16">
        <div>
          <Badge>{badge}</Badge>
          <Heading as="h2" className="mt-3 text-navy">
            {title}
          </Heading>
          <p className="mt-4 mb-7 text-body text-muted">{description}</p>
          <Button
            href={action.href}
            variant="outline"
            className="w-full sm:w-auto"
          >
            {action.label}
          </Button>
        </div>
        <FaqAccordion items={items} />
      </Container>
    </section>
  );
}

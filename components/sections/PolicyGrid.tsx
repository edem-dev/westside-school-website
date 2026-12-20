import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { Policy } from "@/data/policies";
import type { LinkContent } from "@/data/types";

type PolicyGridProps = {
  items: Policy[];
  action: LinkContent;
};

export function PolicyGrid({ items, action }: PolicyGridProps) {
  return (
    <Container className="mt-12">
      <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} tone={item.tone}>
            <Heading as="h3" className="mb-2">
              {item.title}
            </Heading>
            <p className="text-small text-navy">{item.meta}</p>
            <Button href={action.href} variant="outline" className="mt-4">
              {action.label}
            </Button>
          </Card>
        ))}
      </div>
    </Container>
  );
}

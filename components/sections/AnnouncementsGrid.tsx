import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Tag } from "@/components/ui/Tag";
import type { AnnouncementsSectionContent } from "@/data/home";

type AnnouncementsGridProps = AnnouncementsSectionContent;

export function AnnouncementsGrid({
  badge,
  title,
  action,
  items,
}: AnnouncementsGridProps) {
  return (
    <section className="section-y">
      <Container>
        <div className="mb-7 flex flex-col items-start gap-5 md:mb-9 md:flex-row md:items-end md:justify-between md:gap-6">
          <div>
            <Badge>{badge}</Badge>
            <Heading as="h2" className="mt-3 text-navy">
              {title}
            </Heading>
          </div>
          <Button
            href={action.href}
            variant="outline"
            className="w-full sm:w-auto md:shrink-0"
          >
            {action.label}
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.title} tone={item.tone}>
              <Tag>{item.tag}</Tag>
              <Heading as="h3" className="mt-3 mb-2">
                {item.title}
              </Heading>
              <p className="text-small text-navy">{item.body}</p>
              <p className="mt-4 text-meta-strong text-navy">{item.meta}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

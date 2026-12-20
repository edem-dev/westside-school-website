import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Tag } from "@/components/ui/Tag";
import type { Vacancy } from "@/data/careers";
import type { LinkContent } from "@/data/types";

type VacanciesListProps = {
  items: Vacancy[];
  action: LinkContent;
};

export function VacanciesList({ items, action }: VacanciesListProps) {
  return (
    <Container className="mt-12">
      <ul className="flex flex-col gap-4">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex flex-col items-start gap-4 rounded-row border-2 border-navy p-4 md:flex-row md:items-center md:gap-6 md:px-6 md:py-5"
          >
            <div className="w-full min-w-0 md:w-auto md:flex-1">
              <Tag tone={item.tone}>{item.tag}</Tag>
              <Heading as="h3" className="mt-2">
                {item.title}
              </Heading>
              <p className="text-meta text-muted">{item.meta}</p>
            </div>
            <Button
              href={action.href}
              variant="outline"
              className="w-full md:w-auto"
            >
              {action.label}
            </Button>
          </li>
        ))}
      </ul>
    </Container>
  );
}

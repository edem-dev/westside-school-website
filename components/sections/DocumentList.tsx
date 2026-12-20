import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { DocumentItem } from "@/data/downloads";
import type { LinkContent } from "@/data/types";
import { cn } from "@/lib/cn";
import { accentToneClasses } from "@/lib/tone";

type DocumentListProps = {
  items: DocumentItem[];
  action: LinkContent;
};

export function DocumentList({ items, action }: DocumentListProps) {
  return (
    <Container className="mt-12">
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col items-start gap-4 rounded-row border-2 border-navy p-4 md:flex-row md:items-center md:gap-6 md:px-6 md:py-5"
          >
            <div
              className={cn(
                "grid size-14 shrink-0 place-items-center rounded-tile border-2 border-navy text-[13px] leading-normal font-black text-navy",
                accentToneClasses[item.tone],
              )}
            >
              {item.fileType}
            </div>
            <div className="w-full min-w-0 md:w-auto md:flex-1">
              <Heading as="h3">{item.title}</Heading>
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

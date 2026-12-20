import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Tag } from "@/components/ui/Tag";
import type { EventItem } from "@/data/events";
import { cn } from "@/lib/cn";
import { accentToneClasses } from "@/lib/tone";

type EventsListProps = {
  items: EventItem[];
};

export function EventsList({ items }: EventsListProps) {
  return (
    <Container className="mt-12">
      <ul className="flex flex-col gap-4">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex flex-col items-start gap-4 rounded-row border-2 border-navy p-4 md:flex-row md:items-center md:gap-6 md:px-6 md:py-5"
          >
            <div
              className={cn(
                "grid size-[84px] shrink-0 place-items-center rounded-tile-lg border-2 border-navy text-center text-[16px] leading-[1.15] font-black text-navy",
                accentToneClasses[item.tone],
              )}
            >
              {item.day}
              <br />
              {item.month}
            </div>
            <div className="w-full min-w-0 md:w-auto md:flex-1">
              <Heading as="h3" className="mb-1">
                {item.title}
              </Heading>
              <p className="text-meta text-muted">{item.meta}</p>
            </div>
            <Tag>{item.tag}</Tag>
          </li>
        ))}
      </ul>
    </Container>
  );
}

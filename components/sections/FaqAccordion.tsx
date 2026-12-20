import type { FaqItem } from "@/data/types";
import { PlusIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

type FaqAccordionProps = {
  items: FaqItem[];
  className?: string;
};

export function FaqAccordion({ items, className }: FaqAccordionProps) {
  return (
    <div className={cn("border-t-2 border-navy", className)}>
      {items.map((item, index) => (
        <details
          key={item.question}
          open={index === 0}
          className="group border-b-2 border-navy"
        >
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 pt-6 pb-6 group-open:pb-3">
            <h3 className="text-h3 text-navy">{item.question}</h3>
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-pill border-2 border-navy text-navy"
            >
              <PlusIcon className="size-4" />
            </span>
          </summary>
          <p className="pb-6 text-body text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

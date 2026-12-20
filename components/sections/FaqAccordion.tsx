import type { FaqItem } from "@/data/types";
import { cn } from "@/lib/cn";

type FaqAccordionProps = {
  items: FaqItem[];
  columns?: 1 | 2;
  className?: string;
};

type FaqRowProps = {
  item: FaqItem;
  defaultOpen?: boolean;
};

function FaqRow({ item, defaultOpen = false }: FaqRowProps) {
  return (
    <details open={defaultOpen} className="group border-b-2 border-navy">
      <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 pt-6 pb-6 group-open:pb-3">
        <h3 className="text-h3 text-navy">{item.question}</h3>
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-pill border-2 border-navy text-[16px] leading-[normal] font-black text-navy"
        >
          +
        </span>
      </summary>
      <p className="pb-6 text-body text-muted">{item.answer}</p>
    </details>
  );
}

export function FaqAccordion({
  items,
  columns = 1,
  className,
}: FaqAccordionProps) {
  if (columns === 2 && items.length > 1) {
    const midpoint = Math.ceil(items.length / 2);
    const groups = [items.slice(0, midpoint), items.slice(midpoint)];

    return (
      <div
        className={cn(
          "border-t-2 border-navy lg:grid lg:grid-cols-2 lg:gap-x-14",
          className,
        )}
      >
        {groups.map((group, groupIndex) => (
          <div key={groupIndex} className="contents lg:block">
            {group.map((item, itemIndex) => (
              <FaqRow
                key={item.question}
                item={item}
                defaultOpen={groupIndex === 0 && itemIndex === 0}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("border-t-2 border-navy", className)}>
      {items.map((item, index) => (
        <FaqRow key={item.question} item={item} defaultOpen={index === 0} />
      ))}
    </div>
  );
}

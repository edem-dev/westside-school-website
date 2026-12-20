import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import type { ContactInfo } from "@/data/contact";

type ContactInfoGridProps = {
  items: ContactInfo[];
};

export function ContactInfoGrid({ items }: ContactInfoGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <Card key={item.title} tone={item.tone}>
          <Heading as="h3" className="mb-2">
            {item.title}
          </Heading>
          <p className="text-small text-navy">{item.value}</p>
        </Card>
      ))}
    </div>
  );
}

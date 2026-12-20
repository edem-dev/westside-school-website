import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { StaffMember } from "@/data/staff";

type StaffGridProps = {
  items: StaffMember[];
};

export function StaffGrid({ items }: StaffGridProps) {
  return (
    <Container className="mt-12">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:gap-x-6 lg:grid-cols-4">
        {items.map((item, index) => (
          <div key={index}>
            <PhotoFrame
              ratio="4 / 5"
              radius="arch-staff"
              label="Photo"
              sizes="(min-width: 1024px) 270px, 50vw"
            />
            <Heading as="h3" className="mt-3 mb-2">
              {item.name}
            </Heading>
            <p className="text-meta text-muted">{item.meta}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}

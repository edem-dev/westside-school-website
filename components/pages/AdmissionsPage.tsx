import { FormCard } from "@/components/sections/FormCard";
import { KeyDatesCard } from "@/components/sections/KeyDatesCard";
import { StepsGrid } from "@/components/sections/StepsGrid";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Tag } from "@/components/ui/Tag";
import {
  admissionsBring,
  admissionsForm,
  admissionsHero,
  admissionsKeyDates,
  admissionsSteps,
} from "@/data/admissions";

export function AdmissionsPage() {
  return (
    <main className="flex-1">
      <section className="pt-10 md:pt-14 lg:pt-16">
        <Container className="grid items-start gap-10 md:gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <Badge>{admissionsHero.badge}</Badge>
            <Heading as="h1" className="mt-5 mb-5 text-navy">
              {admissionsHero.title}
            </Heading>
            <p className="mb-7 max-w-copy text-body text-muted">
              {admissionsHero.description}
            </p>
            <div className="mb-2 flex flex-wrap gap-2">
              {admissionsHero.tags.map((tag) => (
                <Tag key={tag.label} tone={tag.tone}>
                  {tag.label}
                </Tag>
              ))}
            </div>
          </div>
          <FormCard {...admissionsForm} tone="tint" />
        </Container>
      </section>
      <StepsGrid {...admissionsSteps} />
      <KeyDatesCard keyDates={admissionsKeyDates} bring={admissionsBring} />
    </main>
  );
}

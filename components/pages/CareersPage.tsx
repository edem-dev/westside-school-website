import { PageHeader } from "@/components/sections/PageHeader";
import { VacanciesList } from "@/components/sections/VacanciesList";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import {
  careersCv,
  careersHeader,
  vacancies,
  vacancyApply,
} from "@/data/careers";

export function CareersPage() {
  return (
    <main className="flex-1">
      <PageHeader {...careersHeader} />
      <VacanciesList items={vacancies} action={vacancyApply} />
      <Container className="mt-12">
        <Card
          tone="yellow"
          className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between md:gap-6"
        >
          <div>
            <Heading as="h3">{careersCv.title}</Heading>
            <p className="text-small text-navy">{careersCv.description}</p>
          </div>
          <Button
            href={careersCv.cta.href}
            className="w-full sm:w-auto md:shrink-0"
          >
            {careersCv.cta.label}
          </Button>
        </Card>
      </Container>
    </main>
  );
}

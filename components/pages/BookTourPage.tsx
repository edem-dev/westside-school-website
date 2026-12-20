import { FormCard } from "@/components/sections/FormCard";
import { PageHeader } from "@/components/sections/PageHeader";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { tourForm, tourHeader, tourSteps } from "@/data/tour";

export function BookTourPage() {
  return (
    <main className="flex-1">
      <PageHeader {...tourHeader} />
      <Container className="mt-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="grid content-start gap-4 lg:content-stretch">
            {tourSteps.map((step) => (
              <Card key={step.title} tone={step.tone}>
                <Heading as="h3" className="mb-2">
                  {step.title}
                </Heading>
                <p className="text-small text-navy">{step.body}</p>
              </Card>
            ))}
          </div>
          <FormCard {...tourForm} tone="pale" />
        </div>
      </Container>
    </main>
  );
}

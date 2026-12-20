import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Tag } from "@/components/ui/Tag";
import { tourCta } from "@/data/ctas";
import { programmes, programmesHeader } from "@/data/programmes";

export function ProgrammesPage() {
  return (
    <main className="flex-1">
      <PageHeader {...programmesHeader} />
      <Container className="mt-12">
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {programmes.map((programme) => (
            <Card key={programme.title} tone={programme.tone}>
              <Heading as="h3" className="mb-2">
                {programme.title}
              </Heading>
              <p className="text-small text-navy">{programme.body}</p>
              <div className="mt-4">
                <Tag>{programme.ages}</Tag>
              </div>
            </Card>
          ))}
        </div>
      </Container>
      <CtaBand {...tourCta} />
    </main>
  );
}

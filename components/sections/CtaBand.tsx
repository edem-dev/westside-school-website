import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { CtaBandContent } from "@/data/types";

type CtaBandProps = CtaBandContent & {
  className?: string;
};

export function CtaBand({ title, description, cta }: CtaBandProps) {
  return (
    <section className="section-y">
      <Container>
        <div className="flex flex-col items-start gap-7 rounded-feature bg-navy px-6 py-7 md:flex-row md:items-center md:justify-between md:gap-8 md:px-10 md:py-10 lg:px-16 lg:py-14">
          <div>
            <Heading as="h2" className="text-white">
              {title}
            </Heading>
            <p className="mt-3 text-body text-cta-muted">{description}</p>
          </div>
          <Button
            href={cta.href}
            variant="accent"
            className="w-full sm:w-auto md:shrink-0"
          >
            {cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}

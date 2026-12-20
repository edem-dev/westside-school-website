import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { notFoundContent } from "@/data/not-found";

export function NotFoundPage() {
  const { code, title, description, primaryCta, secondaryCta } =
    notFoundContent;

  return (
    <main className="flex-1">
      <section className="section-y">
        <Container className="text-center">
          <p className="text-404 text-coral">{code}</p>
          <Heading as="h1" size="h2" className="mt-3 text-navy">
            {title}
          </Heading>
          <p className="mx-auto mt-4 mb-9 max-w-copy text-body text-muted">
            {description}
          </p>
          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
            <Button href={primaryCta.href} className="w-full sm:w-auto">
              {primaryCta.label}
            </Button>
            <Button
              href={secondaryCta.href}
              variant="outline"
              className="w-full sm:w-auto"
            >
              {secondaryCta.label}
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}

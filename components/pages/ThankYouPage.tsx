import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { SparkleIcon } from "@/components/ui/Icons";
import { thankYouContent } from "@/data/thank-you";

export function ThankYouPage() {
  const { title, description, primaryCta, secondaryCta } = thankYouContent;

  return (
    <main className="flex-1">
      <section className="section-y">
        <Container className="text-center">
          <div aria-hidden="true" className="leading-[normal]">
            <span className="mx-1.5 inline-block">
              <SparkleIcon className="inline size-10 align-baseline text-neon" />
            </span>
            <span className="mx-1.5 inline-block">
              <SparkleIcon className="inline size-10 align-baseline text-neon" />
            </span>
          </div>
          <Heading as="h1" size="thanks" className="mt-5 mb-5 text-navy">
            {title}
          </Heading>
          <p className="mx-auto mb-9 max-w-copy text-body text-muted">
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

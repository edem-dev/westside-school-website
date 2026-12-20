import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { PageHeaderContent } from "@/data/types";
import { cn } from "@/lib/cn";

type PageHeaderProps = PageHeaderContent & {
  className?: string;
  descriptionClassName?: string;
  children?: ReactNode;
};

export function PageHeader({
  badge,
  title,
  description,
  className,
  descriptionClassName,
  children,
}: PageHeaderProps) {
  const hasWidthClass = descriptionClassName
    ?.split(/\s+/)
    .some((token) => token.startsWith("max-w-"));

  return (
    <section className={cn("pt-10 md:pt-14 lg:pt-16", className)}>
      <Container>
        <Badge>{badge}</Badge>
        <Heading as="h1" className="mt-5 mb-5 text-navy">
          {title}
        </Heading>
        <p
          className={cn(
            !hasWidthClass && "max-w-copy-wide",
            "text-body text-muted",
            descriptionClassName,
          )}
        >
          {description}
        </p>
        {children}
      </Container>
    </section>
  );
}

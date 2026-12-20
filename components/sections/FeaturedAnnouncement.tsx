import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Tag } from "@/components/ui/Tag";
import type { FeaturedAnnouncementContent } from "@/data/news";
import { cn } from "@/lib/cn";

type FeaturedAnnouncementProps = FeaturedAnnouncementContent & {
  className?: string;
};

export function FeaturedAnnouncement({
  tag,
  title,
  body,
  cta,
  className,
}: FeaturedAnnouncementProps) {
  return (
    <section className={cn("mt-12", className)}>
      <Container>
        <div className="grid items-center gap-8 rounded-feature bg-neon p-6 md:p-8 lg:grid-cols-2 lg:gap-10 lg:p-9">
          <PhotoFrame
            ratio="4 / 3"
            radius={28}
            label="Featured photo"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
          <div>
            <Tag>{tag}</Tag>
            <Heading as="h2" className="mt-3 mb-4 text-navy">
              {title}
            </Heading>
            <p className="mb-6 text-body text-navy">{body}</p>
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

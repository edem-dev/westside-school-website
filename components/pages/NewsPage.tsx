import { FeaturedAnnouncement } from "@/components/sections/FeaturedAnnouncement";
import { FilterChips } from "@/components/sections/FilterChips";
import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Tag } from "@/components/ui/Tag";
import {
  featuredAnnouncement,
  newsFilters,
  newsHeader,
  newsItems,
  newsLoadMore,
} from "@/data/news";

export function NewsPage() {
  return (
    <main className="flex-1">
      <PageHeader {...newsHeader} descriptionClassName="mb-7 max-w-none">
        <FilterChips
          label="Filter announcements by category"
          options={newsFilters}
        />
      </PageHeader>
      <FeaturedAnnouncement {...featuredAnnouncement} />
      <Container className="mt-12">
        <div className="grid gap-x-5 gap-y-8 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3">
          {newsItems.map((item, index) => (
            <Card key={index}>
              <PhotoFrame
                ratio="16 / 10"
                radius={18}
                borderWidth={2}
                label="Photo"
                className="mb-4"
                sizes="(min-width: 1024px) 308px, (min-width: 768px) 50vw, 100vw"
              />
              <Tag>{item.tag}</Tag>
              <Heading as="h3" className="mt-3 mb-2">
                {item.title}
              </Heading>
              <p className="text-small text-navy">{item.body}</p>
              <p className="mt-4 text-meta-strong text-navy">{item.meta}</p>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href={newsLoadMore.href} variant="outline">
            {newsLoadMore.label}
          </Button>
        </div>
      </Container>
    </main>
  );
}

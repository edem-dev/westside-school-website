import { FilterChips } from "@/components/sections/FilterChips";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  galleryFilters,
  galleryHeader,
  galleryLoadMore,
  galleryPhotos,
} from "@/data/gallery";

export function GalleryPage() {
  return (
    <main className="flex-1">
      <PageHeader {...galleryHeader} />
      <Container className="mt-7 pb-2">
        <FilterChips
          label="Filter photos by category"
          options={galleryFilters}
        />
      </Container>
      <GalleryGrid items={galleryPhotos} />
      <Container className="mt-12 text-center">
        <Button href={galleryLoadMore.href} variant="outline">
          {galleryLoadMore.label}
        </Button>
      </Container>
    </main>
  );
}

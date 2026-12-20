import { FeaturesGrid } from "@/components/sections/FeaturesGrid";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import {
  facilitiesHeader,
  facilitiesPhotoLabel,
  facilityFeatures,
} from "@/data/facilities";

export function FacilitiesPage() {
  return (
    <main className="flex-1">
      <PageHeader {...facilitiesHeader} />
      <Container className="mt-12">
        <PhotoFrame
          ratio="21 / 9"
          radius={32}
          label={facilitiesPhotoLabel}
          sizes="(min-width: 1200px) 1152px, 100vw"
        />
      </Container>
      <FeaturesGrid items={facilityFeatures} />
    </main>
  );
}

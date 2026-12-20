import { Container } from "@/components/ui/Container";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { GalleryPhoto } from "@/data/gallery";

type GalleryGridProps = {
  items: GalleryPhoto[];
};

export function GalleryGrid({ items }: GalleryGridProps) {
  return (
    <Container className="mt-12">
      <div className="grid grid-cols-2 items-start gap-4 md:gap-5 lg:grid-cols-4">
        {items.map((item, index) => (
          <PhotoFrame
            key={index}
            ratio={item.ratio}
            radius={20}
            label="Photo"
            sizes="(min-width: 1024px) 273px, 50vw"
          />
        ))}
      </div>
    </Container>
  );
}

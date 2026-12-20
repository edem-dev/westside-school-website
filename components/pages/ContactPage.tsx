import { ContactInfoGrid } from "@/components/sections/ContactInfoGrid";
import { FormCard } from "@/components/sections/FormCard";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import {
  contactForm,
  contactHeader,
  contactInfo,
  contactMapLabel,
} from "@/data/contact";

export function ContactPage() {
  return (
    <main className="flex-1">
      <PageHeader {...contactHeader} />
      <Container className="mt-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <ContactInfoGrid items={contactInfo} />
            <div className="mt-4">
              <PhotoFrame
                ratio="16 / 9"
                radius={24}
                label={contactMapLabel}
                sizes="(min-width: 1024px) 552px, 100vw"
              />
            </div>
          </div>
          <FormCard {...contactForm} tone="pale" />
        </div>
      </Container>
    </main>
  );
}

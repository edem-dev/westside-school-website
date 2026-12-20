import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FilterChips } from "@/components/sections/FilterChips";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { faqFilters, faqsCta, faqsHeader, pageFaqs } from "@/data/faqs";

export function FaqsPage() {
  return (
    <main className="flex-1">
      <PageHeader {...faqsHeader} />
      <Container className="mt-7 pb-2">
        <FilterChips label="Filter questions by topic" options={faqFilters} />
      </Container>
      <Container className="mt-12">
        <FaqAccordion items={pageFaqs} columns={2} />
      </Container>
      <CtaBand {...faqsCta} />
    </main>
  );
}

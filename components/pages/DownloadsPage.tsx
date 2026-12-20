import { DocumentList } from "@/components/sections/DocumentList";
import { FilterChips } from "@/components/sections/FilterChips";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import {
  documentAction,
  documents,
  downloadFilters,
  downloadsHeader,
} from "@/data/downloads";

export function DownloadsPage() {
  return (
    <main className="flex-1">
      <PageHeader {...downloadsHeader} />
      <Container className="mt-7 pb-2">
        <FilterChips
          label="Filter documents by category"
          options={downloadFilters}
        />
      </Container>
      <DocumentList items={documents} action={documentAction} />
    </main>
  );
}

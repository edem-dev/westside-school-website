import { EventsList } from "@/components/sections/EventsList";
import { FilterChips } from "@/components/sections/FilterChips";
import { PageHeader } from "@/components/sections/PageHeader";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { eventFilters, events, eventTerms, eventsHeader } from "@/data/events";

export function EventsPage() {
  return (
    <main className="flex-1">
      <PageHeader {...eventsHeader} />
      <Container className="mt-7 pb-2">
        <FilterChips label="Filter events by category" options={eventFilters} />
      </Container>
      <EventsList items={events} />
      <Container className="mt-12">
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {eventTerms.map((term) => (
            <Card key={term.title} tone={term.tone}>
              <Heading as="h3" className="mb-2">
                {term.title}
              </Heading>
              <p className="text-small text-navy">{term.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </main>
  );
}

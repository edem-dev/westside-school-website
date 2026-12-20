import { ActivitiesGrid } from "@/components/sections/ActivitiesGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { tourCta } from "@/data/ctas";
import { activities, lifeAtSchoolHeader } from "@/data/life-at-school";

export function LifeAtSchoolPage() {
  return (
    <main className="flex-1">
      <PageHeader {...lifeAtSchoolHeader} />
      <ActivitiesGrid items={activities} />
      <CtaBand {...tourCta} />
    </main>
  );
}

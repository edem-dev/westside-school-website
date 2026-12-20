import { PageHeader } from "@/components/sections/PageHeader";
import { PolicyGrid } from "@/components/sections/PolicyGrid";
import { policies, policiesHeader, policyAction } from "@/data/policies";

export function PoliciesPage() {
  return (
    <main className="flex-1">
      <PageHeader {...policiesHeader} />
      <PolicyGrid items={policies} action={policyAction} />
    </main>
  );
}

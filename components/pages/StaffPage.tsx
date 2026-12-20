import { PageHeader } from "@/components/sections/PageHeader";
import { StaffGrid } from "@/components/sections/StaffGrid";
import { staffHeader, staffMembers } from "@/data/staff";

export function StaffPage() {
  return (
    <main className="flex-1">
      <PageHeader {...staffHeader} />
      <StaffGrid items={staffMembers} />
    </main>
  );
}

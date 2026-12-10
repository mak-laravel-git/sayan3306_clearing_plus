"use client";

import { Inbox } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { setInterestStatusAction } from "@/app/(admin)/admin/register-interest/actions";
import { formatDate } from "@/components/portal-ui/format";
import { ManagedList, StatusPill } from "@/components/portal-ui/managed-list";
import { PageHeader } from "@/components/portal-ui/page-header";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import type { InterestRow } from "@/lib/admin/interest";

const LABEL = { new: "New", contacted: "Contacted", converted: "Converted" } as const;
const TONES = { New: "warning", Contacted: "soft", Converted: "success" } as const;

/** Everyone who used the public "Register interest" form, newest first. */
export function RegisterInterestScreen({ rows }: { rows: InterestRow[] }) {
  const router = useRouter();

  async function move(row: InterestRow, status: InterestRow["status"]) {
    const result = await setInterestStatusAction(row.id, status);
    if (result.ok) {
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Register Interest" description="Everyone who asked to hear from Clearing+ through the public site. Mark each person as you follow them up." />

      <StatGrid>
        <StatCard label="Submissions" value={rows.length} icon={Inbox} />
        <StatCard label="New" value={rows.filter((row) => row.status === "new").length} tone="muted" />
        <StatCard label="Contacted" value={rows.filter((row) => row.status === "contacted").length} tone="muted" />
        <StatCard label="Converted" value={rows.filter((row) => row.status === "converted").length} tone="success" />
      </StatGrid>

      <ManagedList
        title="Interest inbox"
        rows={rows}
        rowKey={(row) => String(row.id)}
        pageSize={10}
        searchText={(row) => `${row.name} ${row.email} ${row.role} ${row.country}`}
        searchPlaceholder="Search name, email or country"
        tabs={[
          { value: "all", label: "All", match: () => true },
          ...(["new", "contacted", "converted"] as const).map((status) => ({ value: status, label: LABEL[status], match: (row: InterestRow) => row.status === status })),
        ]}
        columns={[
          { key: "name", header: "Name", cell: (row) => <PersonCell name={row.name} subtitle={row.email} /> },
          { key: "role", header: "I am a…", cell: (row) => row.role },
          { key: "country", header: "Country", cell: (row) => row.country },
          { key: "submitted", header: "Submitted", cell: (row) => formatDate(row.submitted_at) },
          { key: "status", header: "Status", cell: (row) => <StatusPill status={LABEL[row.status]} tones={TONES} /> },
        ]}
        actions={(row) => [
          { label: "Mark contacted", onSelect: () => void move(row, "contacted") },
          { label: "Mark converted", onSelect: () => void move(row, "converted") },
          { label: "Mark new", onSelect: () => void move(row, "new") },
        ]}
      />
    </div>
  );
}

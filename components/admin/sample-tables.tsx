"use client";

import {
  ManagedList,
  StatusPill,
  type ListTab,
} from "@/components/portal-ui/managed-list";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { Badge } from "@/components/ui/badge";
import type {
  CountryRow,
  CvRow,
  FoundingClubRow,
  GrassrootsRow,
  HireRow,
  InvoiceRow,
  PaymentRow,
  PlacementRow,
  RegistrationRow,
  VideoRow,
  ClaimRow,
} from "@/lib/preview/admin";

const tabs = <T,>(get: (row: T) => string, values: string[]): ListTab<T>[] => [
  { value: "all", label: "All", match: () => true },
  ...values.map((value) => ({
    value,
    label: value,
    match: (row: T) => get(row) === value,
  })),
];
const uniq = <T,>(
  label: string,
  key: string,
  get: (row: T) => string,
  rows: T[],
) => ({ key, label, options: [...new Set(rows.map(get))], get });

export function ClaimsTable({ rows }: { rows: ClaimRow[] }) {
  return (
    <ManagedList
      title="Recent claims"
      rows={rows}
      rowKey={(r) => r.id}
      searchText={(r) => `${r.id} ${r.player} ${r.club}`}
      searchPlaceholder="Search claim, player or club"
      tabs={tabs((r: ClaimRow) => r.status, ["Open", "Review", "Closed"])}
      filters={[
        uniq("Any club", "club", (r: ClaimRow) => r.club, rows),
        uniq("Any stage", "stage", (r: ClaimRow) => r.stage, rows),
      ]}
      columns={[
        {
          key: "id",
          header: "Claim",
          cell: (r) => <span className="font-medium">{r.id}</span>,
        },
        {
          key: "player",
          header: "Player",
          cell: (r) => <PersonCell name={r.player} subtitle={r.club} />,
        },
        { key: "stage", header: "Stage", cell: (r) => r.stage },
        { key: "opened", header: "Opened", cell: (r) => r.opened },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <StatusPill
              status={r.status}
              tones={{ Open: "soft", Review: "warning", Closed: "success" }}
            />
          ),
        },
      ]}
      actions={() => [
        { label: "Open claim" },
        { label: "Reassign PPM" },
        { label: "Close claim", destructive: true, separatorBefore: true },
      ]}
    />
  );
}

export function CountryTable({ rows }: { rows: CountryRow[] }) {
  return (
    <ManagedList
      title="Markets"
      rows={rows}
      rowKey={(r) => r.country}
      searchText={(r) => r.country}
      searchPlaceholder="Search country"
      columns={[
        {
          key: "country",
          header: "Country",
          cell: (r) => <span className="font-medium">{r.country}</span>,
        },
        {
          key: "players",
          header: "Players",
          align: "right",
          cell: (r) => r.players.toLocaleString("en-GB"),
        },
        { key: "clubs", header: "Clubs", align: "right", cell: (r) => r.clubs },
        {
          key: "claims",
          header: "Active claims",
          align: "right",
          cell: (r) => r.claims,
        },
        {
          key: "growth",
          header: "Growth",
          align: "right",
          cell: (r) => (
            <span className="font-semibold text-emerald-600">{r.growth}</span>
          ),
        },
      ]}
      actions={() => [{ label: "Download country report" }]}
    />
  );
}

const FOUNDING_STATUS_VARIANT: Record<
  FoundingClubRow["status"],
  "success" | "warning" | "soft" | "neutral"
> = {
  Activated: "success",
  Confirmed: "success",
  "Invite sent": "soft",
  Pending: "warning",
};

export function FoundingTable({ rows }: { rows: FoundingClubRow[] }) {
  return (
    <ManagedList
      title="Founding club roster"
      rows={rows}
      rowKey={(r) => r.club}
      searchText={(r) => `${r.club} ${r.tier} ${r.inviteEmail}`}
      searchPlaceholder="Search club"
      tabs={tabs(
        (r: FoundingClubRow) => r.status,
        ["Activated", "Confirmed", "Invite sent", "Pending"],
      )}
      filters={[uniq("Any tier", "tier", (r: FoundingClubRow) => r.tier, rows)]}
      columns={[
        {
          key: "club",
          header: "Club",
          cell: (r) => <PersonCell name={r.club} subtitle={r.inviteEmail} />,
        },
        { key: "tier", header: "Tier", cell: (r) => r.tier },
        { key: "benefit", header: "Benefit", cell: (r) => r.benefit },
        { key: "deadline", header: "Activate by", cell: (r) => r.deadline },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <Badge variant={FOUNDING_STATUS_VARIANT[r.status]}>
              {r.status}
            </Badge>
          ),
        },
      ]}
      actions={() => [
        {
          label: "Resend invite",
          onSelect: () => {
            previewToast("Resend invite (preview)");
          },
        },
        { label: "Edit tier" },
        { label: "Confirm club" },
      ]}
    />
  );
}

export function GrassrootsTable({ rows }: { rows: GrassrootsRow[] }) {
  return (
    <ManagedList
      title="Grassroots allocations"
      description="5% of each paid Placement Fee to the player’s nominated grassroots club — not a regional pool."
      rows={rows}
      rowKey={(r) => r.placement}
      searchText={(r) => `${r.placement} ${r.nominatedClub} ${r.player}`}
      searchPlaceholder="Search placement, club or player"
      columns={[
        {
          key: "placement",
          header: "Placement",
          cell: (r) => <span className="font-medium">{r.placement}</span>,
        },
        {
          key: "placementFee",
          header: "Placement fee paid",
          align: "right",
          cell: (r) => r.placementFee,
        },
        {
          key: "allocation",
          header: "5% allocation",
          align: "right",
          cell: (r) => r.allocation,
        },
        { key: "player", header: "Player", cell: (r) => r.player },
        {
          key: "nominatedClub",
          header: "Nominated club",
          cell: (r) => <PersonCell name={r.nominatedClub} />,
        },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <Badge variant={r.status === "Allocated" ? "success" : "warning"}>
              {r.status}
            </Badge>
          ),
        },
      ]}
      actions={() => [{ label: "View payout statement" }]}
    />
  );
}

export function HiresTable({ rows }: { rows: HireRow[] }) {
  return (
    <ManagedList
      title="Recent hires"
      rows={rows}
      rowKey={(r) => r.candidate}
      searchText={(r) => `${r.candidate} ${r.employer} ${r.role}`}
      searchPlaceholder="Search candidate, employer or role"
      filters={[
        uniq("Any employer", "employer", (r: HireRow) => r.employer, rows),
      ]}
      columns={[
        {
          key: "candidate",
          header: "Candidate",
          cell: (r) => <PersonCell name={r.candidate} subtitle={r.role} />,
        },
        { key: "employer", header: "Employer", cell: (r) => r.employer },
        { key: "salary", header: "First-year base salary", cell: (r) => r.salary },
        { key: "startDate", header: "Start date", cell: (r) => r.startDate },
        { key: "fee", header: "15% success fee", align: "right", cell: (r) => r.fee },
        { key: "paymentDue", header: "Payment due (14 days)", cell: (r) => r.paymentDue },
        { key: "guarantee", header: "Guarantee", cell: (r) => r.guarantee },
      ]}
      actions={() => [{ label: "View hire" }, { label: "Raise invoice" }]}
    />
  );
}

export function InvoicesTable({ rows }: { rows: InvoiceRow[] }) {
  return (
    <ManagedList
      title="Recent invoices"
      rows={rows}
      rowKey={(r) => r.id}
      searchText={(r) => `${r.id} ${r.billedTo}`}
      searchPlaceholder="Search invoice or customer"
      tabs={tabs((r: InvoiceRow) => r.status, ["Paid", "Due", "Overdue"])}
      columns={[
        {
          key: "id",
          header: "Invoice",
          cell: (r) => <span className="font-medium">{r.id}</span>,
        },
        {
          key: "billedTo",
          header: "Billed to",
          cell: (r) => <PersonCell name={r.billedTo} />,
        },
        { key: "issued", header: "Issued", cell: (r) => r.issued },
        {
          key: "amount",
          header: "Amount",
          align: "right",
          cell: (r) => r.amount,
        },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <StatusPill
              status={r.status}
              tones={{ Paid: "success", Due: "soft", Overdue: "destructive" }}
            />
          ),
        },
      ]}
      actions={() => [
        { label: "Download PDF" },
        { label: "Send reminder" },
        { label: "Mark as paid" },
      ]}
    />
  );
}

export function CvTable({ rows }: { rows: CvRow[] }) {
  return (
    <ManagedList
      title="Recent submissions"
      rows={rows}
      rowKey={(r) => r.candidate}
      searchText={(r) => `${r.candidate} ${r.role}`}
      searchPlaceholder="Search candidate or role"
      tabs={tabs(
        (r: CvRow) => r.status,
        ["Approved", "Pending", "Changes requested"],
      )}
      columns={[
        {
          key: "candidate",
          header: "Candidate",
          cell: (r) => <PersonCell name={r.candidate} subtitle={r.role} />,
        },
        { key: "submitted", header: "Submitted", cell: (r) => r.submitted },
        { key: "reviewer", header: "Reviewer", cell: (r) => r.reviewer },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <StatusPill
              status={r.status}
              tones={{
                Approved: "success",
                Pending: "soft",
                "Changes requested": "warning",
              }}
            />
          ),
        },
      ]}
      actions={() => [
        { label: "Open CV" },
        { label: "Approve" },
        { label: "Request changes" },
      ]}
    />
  );
}

export function PaymentsTable({ rows }: { rows: PaymentRow[] }) {
  return (
    <ManagedList
      title="Recent payments"
      rows={rows}
      rowKey={(r) => r.id}
      searchText={(r) => `${r.id} ${r.payer}`}
      searchPlaceholder="Search reference or payer"
      tabs={tabs((r: PaymentRow) => r.status, ["Settled", "Pending", "Failed"])}
      filters={[
        uniq("Any method", "method", (r: PaymentRow) => r.method, rows),
      ]}
      columns={[
        {
          key: "id",
          header: "Reference",
          cell: (r) => <span className="font-medium">{r.id}</span>,
        },
        {
          key: "payer",
          header: "Payer",
          cell: (r) => <PersonCell name={r.payer} />,
        },
        { key: "method", header: "Method", cell: (r) => r.method },
        { key: "date", header: "Date", cell: (r) => r.date },
        {
          key: "amount",
          header: "Amount",
          align: "right",
          cell: (r) => r.amount,
        },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <StatusPill
              status={r.status}
              tones={{
                Settled: "success",
                Pending: "soft",
                Failed: "destructive",
              }}
            />
          ),
        },
      ]}
      actions={() => [
        { label: "View receipt" },
        { label: "Retry payment" },
        { label: "Refund", destructive: true, separatorBefore: true },
      ]}
    />
  );
}

export function PlacementsTable({ rows }: { rows: PlacementRow[] }) {
  return (
    <ManagedList
      title="Recent placements"
      rows={rows}
      rowKey={(r) => r.player}
      searchText={(r) => `${r.player} ${r.club} ${r.position}`}
      searchPlaceholder="Search player or club"
      filters={[uniq("Any club", "club", (r: PlacementRow) => r.club, rows)]}
      columns={[
        {
          key: "player",
          header: "Player",
          cell: (r) => <PersonCell name={r.player} subtitle={r.position} />,
        },
        { key: "club", header: "Club", cell: (r) => r.club },
        { key: "date", header: "Date", cell: (r) => r.date },
        { key: "fee", header: "Fee", align: "right", cell: (r) => r.fee },
      ]}
      actions={() => [{ label: "View placement" }, { label: "Raise invoice" }]}
    />
  );
}

export function RegistrationsTable({ rows }: { rows: RegistrationRow[] }) {
  return (
    <ManagedList
      title="Pipeline"
      rows={rows}
      rowKey={(r) => r.player}
      searchText={(r) => `${r.player} ${r.guardian} ${r.stage}`}
      searchPlaceholder="Search player or guardian"
      tabs={tabs(
        (r: RegistrationRow) => r.status,
        ["Verified", "Pending", "Flagged"],
      )}
      filters={[
        uniq("Any stage", "stage", (r: RegistrationRow) => r.stage, rows),
      ]}
      columns={[
        {
          key: "player",
          header: "Player",
          cell: (r) => (
            <PersonCell name={r.player} subtitle={`Guardian: ${r.guardian}`} />
          ),
        },
        { key: "stage", header: "Stage", cell: (r) => r.stage },
        { key: "submitted", header: "Submitted", cell: (r) => r.submitted },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <StatusPill
              status={r.status}
              tones={{
                Verified: "success",
                Pending: "soft",
                Flagged: "destructive",
              }}
            />
          ),
        },
      ]}
      actions={() => [
        { label: "Review registration" },
        { label: "Verify" },
        { label: "Flag", destructive: true, separatorBefore: true },
      ]}
    />
  );
}

export function VideoTable({ rows }: { rows: VideoRow[] }) {
  return (
    <ManagedList
      title="Review queue"
      rows={rows}
      rowKey={(r) => r.title}
      searchText={(r) => `${r.title} ${r.player}`}
      searchPlaceholder="Search video or player"
      tabs={tabs(
        (r: VideoRow) => r.status,
        ["Pending", "Approved", "Rejected"],
      )}
      columns={[
        {
          key: "title",
          header: "Video",
          cell: (r) => <span className="font-medium">{r.title}</span>,
        },
        {
          key: "player",
          header: "Player",
          cell: (r) => <PersonCell name={r.player} />,
        },
        { key: "uploaded", header: "Uploaded", cell: (r) => r.uploaded },
        { key: "duration", header: "Duration", cell: (r) => r.duration },
        {
          key: "status",
          header: "Status",
          cell: (r) => (
            <StatusPill
              status={r.status}
              tones={{
                Approved: "success",
                Pending: "soft",
                Rejected: "destructive",
              }}
            />
          ),
        },
      ]}
      actions={() => [
        { label: "Watch video" },
        { label: "Approve" },
        { label: "Reject", destructive: true },
      ]}
    />
  );
}

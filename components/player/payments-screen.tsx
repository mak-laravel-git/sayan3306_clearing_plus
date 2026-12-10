"use client";

import { CreditCard, CalendarCheck, Receipt, Wallet } from "lucide-react";
import { useMemo, useState } from "react";

import { DataTable } from "@/components/portal-ui/data-table";
import { formatDate } from "@/components/portal-ui/format";
import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import type { PaymentRow } from "@/lib/registration/api";

const STATUS_BADGE: Record<PaymentRow["status"], { label: string; variant: "success" | "warning" | "destructive" | "neutral" }> = {
  paid: { label: "Paid", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  failed: { label: "Failed", variant: "destructive" },
  cancelled: { label: "Cancelled", variant: "neutral" },
  refunded: { label: "Refunded", variant: "neutral" },
};

const pounds = (minor: number) => `£${(minor / 100).toFixed(2)}`;

/** The player's real payments: the fee, a renewal and any refund, straight from the API. */
export function PaymentsScreen({ payments, expiresAt }: { payments: PaymentRow[]; expiresAt: string | null }) {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  // Pages that were opened and left or replaced are noise; one switch hides them.
  const [hideCancelled, setHideCancelled] = useState(false);

  const filtered = useMemo(
    () =>
      payments.filter(
        (row) =>
          (tab === "all" || row.status === tab) &&
          !(hideCancelled && row.status === "cancelled") &&
          `${row.reference} ${row.description}`.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [payments, search, tab, hideCancelled],
  );
  const pager = usePager(filtered, 5);
  const count = (status: PaymentRow["status"]) => payments.filter((row) => row.status === status).length;
  const paidTotal = payments.filter((row) => row.status === "paid").reduce((sum, row) => sum + row.amount_minor, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Payment History"
        description="Your Annual Player Registration Admin Fee is paid when you submit your registration and fully refunded if it is not approved. Renewal is always your choice and never automatic. There are no other player fees."
      />

      <StatGrid>
        <StatCard label="Paid" value={pounds(paidTotal)} icon={Wallet} note={`${count("paid")} payment${count("paid") === 1 ? "" : "s"}`} tone="primary" />
        <StatCard label="Pending" value={count("pending")} icon={Receipt} note="Waiting for Stripe to confirm" tone="muted" />
        <StatCard label="Refunded" value={count("refunded")} icon={CreditCard} note="Full refund if not approved" tone="muted" />
        <StatCard label="Valid until" value={expiresAt ? formatDate(expiresAt) : "-"} icon={CalendarCheck} note="Renew by hand before it ends" tone="success" />
      </StatGrid>

      <Panel title="Transactions" flush>
        <div className="flex flex-col gap-4">
          <div className="px-5">
            <ListToolbar
              search={search}
              onSearchChange={(value) => {
                setSearch(value);
                pager.reset();
              }}
              placeholder="Search reference or description"
              tabs={{
                value: tab,
                onChange: (value) => {
                  setTab(value);
                  pager.reset();
                },
                items: [
                  { value: "all", label: "All", count: payments.length },
                  { value: "paid", label: "Paid", count: count("paid") },
                  { value: "pending", label: "Pending", count: count("pending") },
                  { value: "failed", label: "Failed", count: count("failed") },
                  { value: "cancelled", label: "Cancelled", count: count("cancelled") },
                  { value: "refunded", label: "Refunded", count: count("refunded") },
                ],
              }}
            />
            {count("cancelled") > 0 ? (
              <label className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Checkbox
                  checked={hideCancelled}
                  onCheckedChange={(checked) => {
                    setHideCancelled(checked === true);
                    pager.reset();
                  }}
                />
                Hide cancelled payments
              </label>
            ) : null}
          </div>
          <DataTable<PaymentRow>
            columns={[
              { key: "id", header: "Reference", cell: (row) => <span className="font-medium text-foreground">{row.reference}</span> },
              {
                key: "description",
                header: "Description",
                cell: (row) => (
                  <span>
                    {row.description}
                    {row.status === "cancelled" && row.cancel_reason ? <span className="block text-xs text-muted-foreground">{row.cancel_reason}</span> : null}
                    {row.paid_by ? <span className="block text-xs text-muted-foreground">Paid by {row.paid_by}</span> : null}
                  </span>
                ),
              },
              { key: "date", header: "Date", cell: (row) => <span className="text-muted-foreground">{row.date ? formatDate(row.date) : "-"}</span> },
              { key: "amount", header: "Amount", align: "right", cell: (row) => <span className="font-medium text-foreground">{row.amount}</span> },
              {
                key: "status",
                header: "Status",
                align: "right",
                cell: (row) => (
                  <Badge variant={STATUS_BADGE[row.status].variant}>
                    {STATUS_BADGE[row.status].label}
                    {row.status === "refunded" && row.refund_status === "pending" ? " (on its way)" : ""}
                  </Badge>
                ),
              },
            ]}
            rows={pager.slice}
            rowKey={(row) => String(row.id)}
            empty={payments.length === 0 ? "No payments yet. Your fee is paid when you submit your registration." : "No payments match these filters."}
          />
          <TablePager pager={pager} noun="payments" />
        </div>
      </Panel>
    </div>
  );
}

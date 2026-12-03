"use client";

import { CreditCard, Download, FileText, Receipt, Wallet } from "lucide-react";
import { useMemo, useState } from "react";

import { DataTable } from "@/components/portal-ui/data-table";
import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { paymentHistory, paymentTrend, playerInvoices, type PaymentRecord } from "@/lib/preview/player";

const STATUS_BADGE: Record<PaymentRecord["status"], { label: string; variant: "success" | "warning" | "destructive" | "neutral" }> = {
  paid: { label: "Paid", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  failed: { label: "Failed", variant: "destructive" },
  refunded: { label: "Refunded", variant: "neutral" },
};

export function PaymentsScreen() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");

  const filtered = useMemo(
    () => paymentHistory.filter((row) => (tab === "all" || row.status === tab) && `${row.id} ${row.description}`.toLowerCase().includes(search.trim().toLowerCase())),
    [search, tab],
  );
  const pager = usePager(filtered, 5);
  const count = (status: PaymentRecord["status"]) => paymentHistory.filter((row) => row.status === status).length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Payment History"
        description="Your Annual Player Registration Admin Fee is paid when you submit your registration and fully refunded if it is not approved. There are no other player fees."
        actions={
          <>
            <PreviewBadge />
            <Button variant="outline" onClick={() => previewToast("Exporting payments")}>
              <Download data-icon="inline-start" aria-hidden /> Export CSV
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard label="Paid this year" value="£24.99" icon={Wallet} note="Across 1 payment" tone="primary" trend={paymentTrend} />
        <StatCard label="Pending" value={count("pending")} icon={Receipt} note="Awaiting bank clearance" tone="muted" />
        <StatCard label="Refunded" value={count("refunded")} icon={CreditCard} note="Full refund if not approved" tone="muted" />
        <StatCard label="Next renewal" value="£24.99" icon={FileText} note="Due 14 Jan 2027" tone="success" />
      </StatGrid>

      <SplitGrid>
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
                    { value: "all", label: "All", count: paymentHistory.length },
                    { value: "paid", label: "Paid", count: count("paid") },
                    { value: "pending", label: "Pending", count: count("pending") },
                    { value: "refunded", label: "Refunded", count: count("refunded") },
                  ],
                }}
              />
            </div>
            <DataTable<PaymentRecord>
              columns={[
                { key: "id", header: "Reference", cell: (row) => <span className="font-medium text-foreground">{row.id}</span> },
                { key: "description", header: "Description", cell: (row) => row.description },
                { key: "date", header: "Date", cell: (row) => <span className="text-muted-foreground">{row.date}</span> },
                { key: "amount", header: "Amount", align: "right", cell: (row) => <span className="font-medium text-foreground">{row.amount}</span> },
                { key: "status", header: "Status", align: "right", cell: (row) => <Badge variant={STATUS_BADGE[row.status].variant}>{STATUS_BADGE[row.status].label}</Badge> },
              ]}
              rows={pager.slice}
              rowKey={(row) => row.id}
              empty="No payments match these filters."
            />
            <TablePager pager={pager} noun="payments" />
          </div>
        </Panel>

        <Panel title="Invoices" description="Download a receipt for your records.">
          <ul className="flex flex-col gap-3">
            {playerInvoices.map((invoice) => (
              <li key={invoice.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 p-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{invoice.id}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {invoice.description} · {invoice.issued}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{invoice.amount}</span>
                  <Button variant="ghost" size="icon-sm" aria-label={`Download ${invoice.id}`} onClick={() => previewToast("Downloading an invoice")}>
                    <Download aria-hidden />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>
    </div>
  );
}

"use client";

import {
  CreditCard,
  Download,
  Gift,
  MoreHorizontal,
  Receipt,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";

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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { paymentSummary, previewInvoices } from "@/lib/preview/club";

const statusVariant = {
  Paid: "success",
  Due: "neutral",
  Overdue: "warning",
} as const;

export function ClubPaymentsScreen() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");

  const filtered = useMemo(
    () =>
      previewInvoices.filter(
        (invoice) =>
          (tab === "all" || invoice.status === tab) &&
          `${invoice.id} ${invoice.description}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [search, tab],
  );
  const pager = usePager(filtered, 6);
  const count = (status: string) =>
    previewInvoices.filter((invoice) => invoice.status === status).length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club"
        title="Payments & Invoices"
        description="One consolidated monthly Claim invoice per club (with Claim credit applied once). Licence invoices show the full fee and the Founding credit."
        actions={
          <>
            <PreviewBadge />
            <Button
              variant="outline"
              onClick={() => previewToast("Exporting invoices")}
            >
              <Download data-icon="inline-start" aria-hidden /> Export
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard
          label="Invoices this year"
          value={previewInvoices.length}
          icon={Receipt}
          note="Across all fees"
          tone="muted"
        />
        <StatCard
          label="Outstanding"
          value={count("Due") + count("Overdue")}
          icon={CreditCard}
          note="Next due 14 Mar 2026"
          tone="primary"
        />
        <StatCard
          label="Paid this year"
          value={paymentSummary.paidYear}
          icon={Wallet}
          note="Including licence"
          tone="muted"
          trend={paymentSummary.trend}
        />
        <StatCard
          label="Claim credit applied"
          value="£100.00"
          icon={Gift}
          note="Once on eligible monthly Claim invoice"
          tone="success"
        />
      </StatGrid>

      <SplitGrid>
        <Panel title="Invoices" flush>
          <div className="flex flex-col gap-4">
            <div className="px-5">
              <ListToolbar
                search={search}
                onSearchChange={(value) => {
                  setSearch(value);
                  pager.reset();
                }}
                placeholder="Search invoices"
                tabs={{
                  value: tab,
                  onChange: (value) => {
                    setTab(value);
                    pager.reset();
                  },
                  items: [
                    {
                      value: "all",
                      label: "All",
                      count: previewInvoices.length,
                    },
                    { value: "Paid", label: "Paid", count: count("Paid") },
                    { value: "Due", label: "Due", count: count("Due") },
                  ],
                }}
              />
            </div>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-5 text-xs tracking-wide text-muted-foreground uppercase">
                    Invoice
                  </TableHead>
                  <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">
                    Description
                  </TableHead>
                  <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">
                    Amount
                  </TableHead>
                  <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">
                    Status
                  </TableHead>
                  <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">
                    Date
                  </TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {pager.slice.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="px-5 font-medium">
                      {invoice.id}
                    </TableCell>
                    <TableCell>{invoice.description}</TableCell>
                    <TableCell>{invoice.amount}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[invoice.status]}>
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {invoice.date}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Actions for ${invoice.id}`}
                          >
                            <MoreHorizontal aria-hidden />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onSelect={() =>
                              previewToast("Downloading an invoice")
                            }
                          >
                            Download PDF
                          </DropdownMenuItem>
                          {invoice.status !== "Paid" ? (
                            <DropdownMenuItem
                              onSelect={() => previewToast("Paying an invoice")}
                            >
                              Pay now
                            </DropdownMenuItem>
                          ) : null}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {pager.slice.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="px-5 py-8 text-center text-sm text-muted-foreground"
                    >
                      No invoices match these filters.
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>
            <TablePager pager={pager} noun="invoices" />
          </div>
        </Panel>

        <Panel
          title="Payment method"
          description="Used for claim fees and renewals."
        >
          <div className="flex items-center gap-3 rounded-lg border border-slate-200/80 p-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-white">
              <CreditCard className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold">Visa ending 4242</p>
              <p className="text-xs text-muted-foreground">Expires 09/28</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="mt-4 w-full"
            onClick={() => previewToast("Updating the card")}
          >
            Update card
          </Button>
        </Panel>
      </SplitGrid>
    </div>
  );
}

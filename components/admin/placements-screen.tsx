"use client";

import { Plus, Receipt, Trophy } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

import {
  calculateFeeAction,
  createExtensionAction,
  createPlacementAction,
  lookupPartyAction,
  quotePlacementAction,
  receivePaymentAction,
  saveClubTermsAction,
  savePaymentTermsAction,
  voidInvoiceAction,
} from "@/app/(admin)/admin/placements/actions";
import { DateField } from "@/components/forms/date-field";
import { LookupField, type LookupItem } from "@/components/forms/lookup-field";
import { SelectField } from "@/components/forms/select-field";
import { formatDate } from "@/components/portal-ui/format";
import { PageHeader } from "@/components/portal-ui/page-header";
import { CountryFilterBar } from "@/components/admin/country-filter-bar";
import { downloadCsv } from "@/lib/csv";
import { Panel } from "@/components/portal-ui/panel";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { ActionResult } from "@/lib/actions/result";
import type { InvoiceRow, PlacementRow } from "@/lib/admin/placements";

const STATUS: Record<string, "success" | "warning" | "destructive" | "neutral"> = { paid: "success", issued: "warning", part_paid: "warning", overdue: "destructive", void: "neutral" };
const titleCase = (value: string) => value.replace(/_/g, " ").replace(/^\w/, (char) => char.toUpperCase());

function useAct() {
  const router = useRouter();
  const [pending, start] = useTransition();

  function act(work: () => Promise<ActionResult>, done?: () => void) {
    start(async () => {
      const result = await work();
      if (result.ok) {
        toast.success(result.message);
        done?.();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  return { act, pending };
}

type Target = { kind: "placement" } | { kind: "extension"; parent: PlacementRow };

/** Placements: the fee comes from the TOTAL value of the contract, never the first year. */
export function PlacementsScreen({ placements: allPlacements, defaultDays }: { placements: PlacementRow[]; defaultDays: number }) {
  const [country, setCountry] = useState("all");
  const placements = country === "all" ? allPlacements : allPlacements.filter((row) => row.country === country);
  const countries = [...new Set(allPlacements.map((row) => row.country).filter((c): c is string => !!c))].sort();
  const { act, pending } = useAct();
  const [target, setTarget] = useState<Target | null>(null);
  const [form, setForm] = useState({ value: "", start: "", end: "", salary: "", period: "annual", signing: "" });
  const [player, setPlayer] = useState<LookupItem | null>(null);
  const [club, setClub] = useState<LookupItem | null>(null);
  const [contract, setContract] = useState<File | null>(null);
  const [clubForTerms, setClubForTerms] = useState<LookupItem | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [days, setDays] = useState(String(defaultDays));
  const [clubDays, setClubDays] = useState("");

  const fees = placements.reduce((sum, row) => sum + row.fee_minor, 0);

  async function calculate(value: string, kind: "placement" | "extension") {
    const number = Number(value);
    if (!number || number <= 0) return setPreview(null);
    const result = await calculateFeeAction(number, kind);
    setPreview(result.ok ? `Fee ${result.fee}. ${result.rule}` : result.message);
  }

  function close() {
    setTarget(null);
    setPreview(null);
    setForm({ value: "", start: "", end: "", salary: "", period: "annual", signing: "" });
    setPlayer(null);
    setClub(null);
    setContract(null);
  }

  const searchPlayers = useCallback((query: string) => lookupPartyAction("player", query), []);
  const searchClubs = useCallback((query: string) => lookupPartyAction("club", query), []);

  /** The total and the fee, worked out from the salary and the dates as they are typed. */
  useEffect(() => {
    if (target?.kind !== "placement") return;
    if (!Number(form.salary) || !form.start || !form.end) return;
    let current = true;
    const timer = setTimeout(async () => {
      const result = await quotePlacementAction({ salary_amount: form.salary, salary_period: form.period, contract_start: form.start, contract_end: form.end, signing_on_fee: form.signing || "0" });
      if (current) setPreview(result.ok ? `Total contract value ${result.total}. Placement fee ${result.fee} (${result.rule === "minimum" ? "the £3,000 minimum" : "10% of the total"}).` : result.message);
    }, 300);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [target, form.salary, form.period, form.start, form.end, form.signing]);

  function save() {
    if (!target) return;
    if (target.kind === "placement") {
      if (!player || !club || !contract) return;
      const body = new FormData();
      body.set("player_id", String(player.id));
      body.set("club_id", String(club.id));
      body.set("contract_start", form.start);
      body.set("contract_end", form.end);
      body.set("salary_amount", form.salary);
      body.set("salary_period", form.period);
      if (form.signing) body.set("signing_on_fee", form.signing);
      body.set("signed_contract", contract);
      act(() => createPlacementAction(body), close);
    } else {
      act(() => createExtensionAction(target.parent.id, { contract_value: Number(form.value), contract_end: form.end || null }), close);
    }
  }

  const set = (key: keyof typeof form, kind: "placement" | "extension") => (event: { target: { value: string } }) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    if (key === "value" && kind === "extension") void calculate(event.target.value, kind);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Football Placements"
        description="The placement fee is the greater of £3,000 or 10% of the TOTAL contract value. An extension is 10% of its own value, with no minimum, and stays linked to the original placement."
        actions={<Button onClick={() => setTarget({ kind: "placement" })}><Plus data-icon="inline-start" aria-hidden /> New placement</Button>}
      />

      <StatGrid>
        <StatCard label="Placements" value={placements.filter((row) => row.kind === "placement").length} icon={Trophy} />
        <StatCard label="Extensions" value={placements.filter((row) => row.kind === "extension").length} tone="muted" />
        <StatCard label="Fees invoiced" value={`£${(fees / 100).toLocaleString("en-GB")}`} icon={Receipt} tone="success" />
        <StatCard label="Default payment terms" value={`${defaultDays} days`} tone="muted" />
      </StatGrid>

      <Panel title="Placements and extensions" flush>
        <CountryFilterBar countries={countries} value={country} onChange={setCountry} onExport={() => downloadCsv("placements.csv", ["Player", "Club", "Country", "Contract value", "Fee"], placements.map((row) => [row.player.name, row.club.name, row.country, row.contract_value, row.fee]))} />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Player</TableHead>
              <TableHead>Club</TableHead>
              <TableHead>Contract value</TableHead>
              <TableHead>Fee</TableHead>
              <TableHead>Invoice</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {placements.length === 0 ? <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No placements yet.</TableCell></TableRow> : null}
            {placements.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium">{row.player.name ?? `#${row.player.id}`}{row.kind === "extension" ? <Badge className="ml-2" variant="soft">Extension of #{row.extends}</Badge> : null}</TableCell>
                <TableCell>{row.club.name ?? `#${row.club.id}`}</TableCell>
                <TableCell>{row.contract_value}{row.salary ? <span className="block text-xs text-muted-foreground">{row.salary}{row.signing_on_fee ? ` + ${row.signing_on_fee} signing-on` : ""}</span> : null}{row.has_contract ? <a href={`/api/admin/placements/${row.id}/contract`} target="_blank" rel="noreferrer" className="block text-xs font-medium text-primary underline-offset-2 hover:underline">Signed contract</a> : null}{row.contract_end ? <span className="block text-xs text-muted-foreground">to {formatDate(row.contract_end)}</span> : null}</TableCell>
                <TableCell>{row.fee}<span className="block text-xs text-muted-foreground">{row.fee_rule}</span></TableCell>
                <TableCell>{row.invoices.map((invoice) => <Badge key={invoice.id} variant={STATUS[invoice.status] ?? "neutral"}>{invoice.number} · {titleCase(invoice.status)}</Badge>)}</TableCell>
                <TableCell className="text-right">
                  {row.kind === "placement" ? <Button size="sm" variant="outline" onClick={() => setTarget({ kind: "extension", parent: row })}>Add extension</Button> : null}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>

      <Panel title="Payment terms" description="How many days a club has to pay an invoice. A club can have its own terms; leave it empty to follow the platform.">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="terms-default">Platform default (days)</Label>
              <Input id="terms-default" type="number" min={1} max={365} className="w-28" value={days} onChange={(event) => setDays(event.target.value)} />
            </div>
            <Button disabled={pending || !Number(days)} onClick={() => act(() => savePaymentTermsAction(Number(days)))}>Save</Button>
          </div>
          <div className="flex flex-wrap items-end gap-3 border-t pt-6">
            <div className="grid gap-1.5">
              <Label htmlFor="terms-club">Club</Label>
              <LookupField id="terms-club" value={clubForTerms} onChange={setClubForTerms} search={searchClubs} placeholder="Search by club name" className="w-64" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="terms-club-days">Days (empty = platform)</Label>
              <Input id="terms-club-days" type="number" min={1} max={365} className="w-28" value={clubDays} onChange={(event) => setClubDays(event.target.value)} />
            </div>
            <Button variant="outline" disabled={pending || !clubForTerms} onClick={() => act(() => saveClubTermsAction(clubForTerms?.id ?? 0, clubDays === "" ? null : Number(clubDays)))}>Save for this club</Button>
          </div>
        </div>
      </Panel>

      <Dialog open={target !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{target?.kind === "extension" ? "Add an extension" : "New placement"}</DialogTitle>
            <DialogDescription>
              {target?.kind === "extension" ? `Extends placement #${target.parent.id} for ${target.parent.player.name ?? "the player"}. The fee is 10% of the extension's own value.` : "Enter the contract dates, the guaranteed basic salary and any signing-on fee. We work out the total value of the whole contract and the placement fee."}
            </DialogDescription>
          </DialogHeader>
          {target?.kind === "placement" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5"><Label htmlFor="pl-player">Player</Label><LookupField id="pl-player" value={player} onChange={setPlayer} search={searchPlayers} placeholder="Search by name or email" /></div>
              <div className="grid gap-1.5"><Label htmlFor="pl-club">Club</Label><LookupField id="pl-club" value={club} onChange={setClub} search={searchClubs} placeholder="Search by club name" /></div>
              <div className="grid gap-1.5"><Label htmlFor="pl-start">Contract start</Label><DateField id="pl-start" value={form.start} onChange={(value) => setForm((current) => ({ ...current, start: value }))} /></div>
              <div className="grid gap-1.5"><Label htmlFor="pl-end">Contract end</Label><DateField id="pl-end" value={form.end} onChange={(value) => setForm((current) => ({ ...current, end: value }))} /></div>
              <div className="grid gap-1.5"><Label htmlFor="pl-salary">Guaranteed basic salary (£)</Label><Input id="pl-salary" type="number" min={0} step="0.01" value={form.salary} onChange={set("salary", "placement")} /></div>
              <div className="grid gap-1.5"><Label htmlFor="pl-period">Salary is quoted</Label><SelectField id="pl-period" value={form.period} onChange={(value) => setForm((current) => ({ ...current, period: value || "annual" }))} options={[{ value: "weekly", label: "Per week" }, { value: "monthly", label: "Per month" }, { value: "annual", label: "Per year" }]} /></div>
              <div className="grid gap-1.5 sm:col-span-2"><Label htmlFor="pl-signing">Signing-on fee (£, optional)</Label><Input id="pl-signing" type="number" min={0} step="0.01" value={form.signing} onChange={set("signing", "placement")} /></div>
              {preview && Number(form.salary) && form.start && form.end ? <p role="status" className="rounded-lg bg-muted px-3 py-2 text-sm sm:col-span-2">{preview}</p> : null}
              <div className="grid gap-1.5 sm:col-span-2">
                <Label htmlFor="pl-contract">Signed contract (required)</Label>
                <Input id="pl-contract" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => setContract(event.target.files?.[0] ?? null)} />
                <p className="text-xs text-muted-foreground">PDF, JPG or PNG up to 10 MB. Only Admins and Placement Managers can open it.</p>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5 sm:col-span-2"><Label htmlFor="pl-value">Extension value (£)</Label><Input id="pl-value" type="number" min={0} step="0.01" value={form.value} onChange={set("value", "extension")} /></div>
              {preview ? <p role="status" className="rounded-lg bg-muted px-3 py-2 text-sm sm:col-span-2">{preview}</p> : null}
              <div className="grid gap-1.5 sm:col-span-2"><Label htmlFor="pl-end">New contract end</Label><DateField id="pl-end" value={form.end} onChange={(value) => setForm((current) => ({ ...current, end: value }))} /></div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={close}>Cancel</Button>
            <Button disabled={pending || (target?.kind === "extension" ? !Number(form.value) : !player || !club || !contract || !Number(form.salary) || !form.start || !form.end)} onClick={save}>{pending ? "Saving…" : "Save and invoice"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** Every invoice, with money received recorded by hand. Cancelling is only possible before any money arrived. */
export function InvoicesScreen({ placements }: { placements: PlacementRow[] }) {
  const { act, pending } = useAct();
  const [paying, setPaying] = useState<{ invoice: InvoiceRow; who: string } | null>(null);
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");

  const rows = placements.flatMap((placement) => placement.invoices.map((invoice) => ({ invoice, who: `${placement.player.name ?? "Player"} · ${placement.club.name ?? "Club"}` })));
  const count = (status: string) => rows.filter((row) => row.invoice.status === status).length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Invoices" description="Placement and extension invoices. Record each payment as it arrives: the 5% grassroots share is counted on money actually received." />

      <StatGrid>
        <StatCard label="Invoices" value={rows.length} icon={Receipt} />
        <StatCard label="Paid" value={count("paid")} tone="success" />
        <StatCard label="Waiting" value={count("issued") + count("part_paid")} tone="muted" />
        <StatCard label="Overdue" value={count("overdue")} tone="muted" />
      </StatGrid>

      <Panel title="All invoices" flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Number</TableHead>
              <TableHead>For</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Received</TableHead>
              <TableHead>Due</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? <TableRow><TableCell colSpan={7} className="py-8 text-center text-muted-foreground">No invoices yet.</TableCell></TableRow> : null}
            {rows.map(({ invoice, who }) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.number}</TableCell>
                <TableCell>{who}</TableCell>
                <TableCell>{invoice.amount}</TableCell>
                <TableCell>{invoice.paid}</TableCell>
                <TableCell>{invoice.due_at ? formatDate(invoice.due_at) : "-"}<span className="block text-xs text-muted-foreground">{invoice.terms_days}-day terms</span></TableCell>
                <TableCell><Badge variant={STATUS[invoice.status] ?? "neutral"}>{titleCase(invoice.status)}</Badge></TableCell>
                <TableCell className="text-right">
                  {invoice.status !== "paid" && invoice.status !== "void" ? (
                    <div className="flex justify-end gap-2">
                      <Button size="sm" onClick={() => setPaying({ invoice, who })}>Record payment</Button>
                      {invoice.paid === "£0.00" ? <Button size="sm" variant="ghost" disabled={pending} onClick={() => act(() => voidInvoiceAction(invoice.id))}>Cancel</Button> : null}
                    </div>
                  ) : null}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>

      <Dialog open={paying !== null} onOpenChange={(open) => !open && setPaying(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record a payment</DialogTitle>
            <DialogDescription>{paying?.invoice.number} · {paying?.who} · {paying?.invoice.amount}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-1.5"><Label htmlFor="pay-amount">Amount received (£)</Label><Input id="pay-amount" type="number" min={0} step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} /></div>
            <div className="grid gap-1.5"><Label htmlFor="pay-ref">Bank reference (optional)</Label><Input id="pay-ref" maxLength={80} value={reference} onChange={(event) => setReference(event.target.value)} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPaying(null)}>Cancel</Button>
            <Button disabled={pending || !Number(amount)} onClick={() => paying && act(() => receivePaymentAction(paying.invoice.id, Number(amount), reference.trim() || null), () => { setPaying(null); setAmount(""); setReference(""); })}>Record</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

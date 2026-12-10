"use client";

import { Plus, Sprout } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { createClubAction, linkPlayerAction, mergeClubAction, payQuarterAction, updateClubAction, verifyClubAction } from "@/app/(admin)/admin/grassroots/actions";
import { SelectField } from "@/components/forms/select-field";
import { PageHeader } from "@/components/portal-ui/page-header";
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
import type { GrassrootsClubRow, GrassrootsNomination } from "@/lib/admin/grassroots";

type Draft = {
  id: number | null;
  name: string;
  country: string;
  town_city: string;
  postcode: string;
  affiliation_proof: string;
  officer_name: string;
  officer_role: string;
  officer_email: string;
  officer_phone: string;
  bank_details: string;
  bank_confirmation: string;
  link_player_id: number | null;
};

const ROLES = ["chair", "secretary", "treasurer", "manager", "other"].map((value) => ({ value, label: value.replace(/^\w/, (c) => c.toUpperCase()) }));

const blank = (): Draft => ({ id: null, name: "", country: "", town_city: "", postcode: "", affiliation_proof: "", officer_name: "", officer_role: "", officer_email: "", officer_phone: "", bank_details: "", bank_confirmation: "", link_player_id: null });

const quarter = () => {
  const now = new Date();
  return `${now.getFullYear()}-Q${Math.floor(now.getMonth() / 3) + 1}`;
};

/** Grassroots clubs: work through nominations, keep the records, verify before any money is paid. */
export function GrassrootsScreen({ clubs, nominations }: { clubs: GrassrootsClubRow[]; nominations: GrassrootsNomination[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [batch, setBatch] = useState(quarter());
  const [merging, setMerging] = useState<GrassrootsClubRow | null>(null);
  const [mergeInto, setMergeInto] = useState("");
  const [linking, setLinking] = useState<GrassrootsNomination | null>(null);
  const [linkTo, setLinkTo] = useState("");

  const open = clubs.filter((club) => club.status !== "merged");
  const verified = open.filter((club) => club.status === "verified").length;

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

  function save() {
    if (!draft) return;
    const { id, ...fields } = draft;
    const clean = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, typeof value === "string" && value.trim() === "" ? null : value]));
    act(() => (id === null ? createClubAction(clean) : updateClubAction(id, clean)), () => setDraft(null));
  }

  const set = (key: keyof Draft) => (event: { target: { value: string } }) => setDraft((current) => (current ? { ...current, [key]: event.target.value } : current));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Give Back to Grassroots"
        description="5% of each placement fee actually received goes to the grassroots club the player nominated. A club is paid only after you have verified it: officer, proof of affiliation and a confirmed bank account."
        actions={<Button onClick={() => setDraft(blank())}><Plus data-icon="inline-start" aria-hidden /> New club</Button>}
      />

      <StatGrid>
        <StatCard label="Clubs" value={open.length} icon={Sprout} tone="success" />
        <StatCard label="Verified" value={verified} tone="muted" />
        <StatCard label="To verify" value={open.length - verified} tone="muted" />
        <StatCard label="Nominations to sort" value={nominations.length} tone="muted" note="Not linked to a club yet" />
      </StatGrid>

      <Panel title="Nominations to sort" description="What players typed. Create a club from it, or link it to a club you already have.">
        {nominations.length === 0 ? <p className="text-sm text-muted-foreground">Every nomination is linked.</p> : null}
        <ul className="grid gap-2">
          {nominations.map((nomination) => (
            <li key={`${nomination.player.id}`} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm">
              <span>
                <span className="font-medium">{nomination.name}</span>
                <span className="block text-xs text-muted-foreground">{[nomination.town_city, nomination.country, nomination.postcode].filter(Boolean).join(", ") || "No place given"} · nominated by {nomination.player.name ?? nomination.player.email}</span>
                {nomination.contact_name || nomination.contact_email ? <span className="block text-xs text-muted-foreground">Contact: {[nomination.contact_name, nomination.contact_email].filter(Boolean).join(" · ")}</span> : null}
              </span>
              <span className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setDraft({ ...blank(), name: nomination.name, country: nomination.country ?? "", town_city: nomination.town_city ?? "", postcode: nomination.postcode ?? "", officer_name: nomination.contact_name ?? "", officer_email: nomination.contact_email ?? "", link_player_id: nomination.player.id })}>Create club</Button>
                <Button size="sm" variant="outline" disabled={open.length === 0} onClick={() => setLinking(nomination)}>Link to a club</Button>
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Clubs" flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Club</TableHead>
              <TableHead>Place</TableHead>
              <TableHead>Officer</TableHead>
              <TableHead>Players</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {open.length === 0 ? <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No grassroots clubs yet.</TableCell></TableRow> : null}
            {open.map((club) => (
              <TableRow key={club.id}>
                <TableCell className="font-medium">{club.name}</TableCell>
                <TableCell>{[club.town_city, club.country].join(", ")}</TableCell>
                <TableCell>{club.officer.name ?? "-"}{club.officer.email ? <span className="block text-xs text-muted-foreground">{club.officer.email}</span> : null}</TableCell>
                <TableCell>{club.nominations}</TableCell>
                <TableCell>
                  <Badge variant={club.status === "verified" ? "success" : "warning"}>{club.status === "verified" ? "Verified" : "Unverified"}</Badge>
                  {club.bank.on_file ? <span className="block text-xs text-muted-foreground">Account ending {club.bank.ending}</span> : null}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-wrap justify-end gap-2">
                    <Button size="sm" variant="outline" onClick={() => setDraft({ ...blank(), id: club.id, name: club.name, country: club.country, town_city: club.town_city, postcode: club.postcode ?? "", affiliation_proof: club.affiliation_proof ?? "", officer_name: club.officer.name ?? "", officer_role: club.officer.role ?? "", officer_email: club.officer.email ?? "", officer_phone: club.officer.phone ?? "", bank_confirmation: club.bank.confirmation ?? "" })}>Edit</Button>
                    {club.status !== "verified" ? <Button size="sm" disabled={pending} onClick={() => act(() => verifyClubAction(club.id))}>Verify</Button> : null}
                    <Button size="sm" variant="ghost" disabled={open.length < 2} onClick={() => setMerging(club)}>Merge…</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>

      <Panel title="Quarterly payout" description="Pays every verified club what has built up. Unverified clubs stay held until you verify them.">
        <div className="flex flex-wrap items-end gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="batch">Quarter</Label>
            <Input id="batch" value={batch} onChange={(event) => setBatch(event.target.value)} placeholder="2026-Q4" className="w-32" />
          </div>
          <Button disabled={pending || !/^\d{4}-Q[1-4]$/.test(batch)} onClick={() => act(() => payQuarterAction(batch))}>Record payout</Button>
        </div>
      </Panel>

      <Dialog open={draft !== null} onOpenChange={(isOpen) => !isOpen && setDraft(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{draft?.id ? "Edit grassroots club" : "New grassroots club"}</DialogTitle>
            <DialogDescription>Changing the officer or the bank account sets a verified club back to Unverified. The account number is never shown again once saved.</DialogDescription>
          </DialogHeader>
          {draft ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Club name" className="sm:col-span-2"><Input value={draft.name} onChange={set("name")} maxLength={160} /></Field>
              <Field label="Country"><Input value={draft.country} onChange={set("country")} maxLength={120} /></Field>
              <Field label="Town or city"><Input value={draft.town_city} onChange={set("town_city")} maxLength={120} /></Field>
              <Field label="Postcode"><Input value={draft.postcode} onChange={set("postcode")} maxLength={20} /></Field>
              <Field label="Proof of affiliation (reference or link)"><Input value={draft.affiliation_proof} onChange={set("affiliation_proof")} maxLength={255} /></Field>
              <Field label="Officer name"><Input value={draft.officer_name} onChange={set("officer_name")} maxLength={160} /></Field>
              <Field label="Officer role"><SelectField options={ROLES} value={draft.officer_role} onChange={(value) => setDraft({ ...draft, officer_role: value })} /></Field>
              <Field label="Officer email"><Input type="email" value={draft.officer_email} onChange={set("officer_email")} maxLength={160} /></Field>
              <Field label="Officer phone"><Input value={draft.officer_phone} onChange={set("officer_phone")} maxLength={40} /></Field>
              <Field label={draft.id ? "Bank account (leave empty to keep the saved one)" : "Bank account"}><Input value={draft.bank_details} onChange={set("bank_details")} maxLength={500} autoComplete="off" /></Field>
              <Field label="How the account was confirmed"><Input value={draft.bank_confirmation} onChange={set("bank_confirmation")} maxLength={255} /></Field>
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDraft(null)}>Cancel</Button>
            <Button disabled={pending || !draft || draft.name.trim() === "" || draft.country.trim() === "" || draft.town_city.trim() === ""} onClick={save}>{pending ? "Saving…" : "Save"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={merging !== null} onOpenChange={(isOpen) => !isOpen && setMerging(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Merge {merging?.name}</DialogTitle>
            <DialogDescription>Players and contributions move to the club you pick, and this record is closed. It cannot be undone.</DialogDescription>
          </DialogHeader>
          <SelectField options={open.filter((club) => club.id !== merging?.id).map((club) => ({ value: String(club.id), label: `${club.name} · ${club.town_city}` }))} value={mergeInto} onChange={setMergeInto} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setMerging(null)}>Cancel</Button>
            <Button variant="destructive" disabled={pending || mergeInto === ""} onClick={() => merging && act(() => mergeClubAction(merging.id, Number(mergeInto)), () => { setMerging(null); setMergeInto(""); })}>Merge</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={linking !== null} onOpenChange={(isOpen) => !isOpen && setLinking(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Link {linking?.name}</DialogTitle>
            <DialogDescription>The nomination by {linking?.player.name ?? linking?.player.email} will count towards the club you pick.</DialogDescription>
          </DialogHeader>
          <SelectField options={open.map((club) => ({ value: String(club.id), label: `${club.name} · ${club.town_city}` }))} value={linkTo} onChange={setLinkTo} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setLinking(null)}>Cancel</Button>
            <Button disabled={pending || linkTo === ""} onClick={() => linking && act(() => linkPlayerAction(Number(linkTo), linking.player.id), () => { setLinking(null); setLinkTo(""); })}>Link</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`grid gap-1.5 ${className ?? ""}`}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

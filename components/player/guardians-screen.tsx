"use client";

import { Eye, Mail, MailPlus, MoreHorizontal, RefreshCw, ShieldCheck, UserMinus, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import { inviteGuardianAction, removeGuardianAction, resendGuardianAction } from "@/app/(player)/player/guardians/actions";
import { formatDate } from "@/components/portal-ui/format";
import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { Panel } from "@/components/portal-ui/panel";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { SelectField } from "@/components/forms/select-field";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { GuardianLinkRow, GuardiansOverview } from "@/lib/account/api";

type Result = { ok: boolean; message: string };

const RELATIONSHIPS = [
  { value: "mother", label: "Mother" },
  { value: "father", label: "Father" },
  { value: "step_parent", label: "Step-parent" },
  { value: "grandparent", label: "Grandparent" },
  { value: "legal_guardian", label: "Legal guardian" },
  { value: "foster_carer", label: "Foster carer" },
  { value: "other", label: "Other" },
];

const STATUS: Record<GuardianLinkRow["status"], { label: string; variant: "success" | "warning" | "neutral" | "destructive" }> = {
  accepted: { label: "Linked", variant: "success" },
  invited: { label: "Invited", variant: "warning" },
  expired: { label: "Expired", variant: "neutral" },
  declined: { label: "Declined", variant: "destructive" },
  revoked: { label: "Removed", variant: "neutral" },
};

function nameFromEmail(email: string): string {
  return (email.split("@")[0] ?? email)
    .split(/[._-]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function GuardiansScreen({ overview }: { overview: GuardiansOverview }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [email, setEmail] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [other, setOther] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [detail, setDetail] = useState<GuardianLinkRow | null>(null);

  const rows = overview.guardians;
  const visible = overview.visible;

  function run(work: () => Promise<Result>, after?: () => void) {
    startTransition(async () => {
      const result = await work();
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      after?.();
      router.refresh();
    });
  }

  const filtered = useMemo(
    () => rows.filter((row) => (tab === "all" || row.status === tab) && row.email.toLowerCase().includes(search.trim().toLowerCase())),
    [rows, search, tab],
  );
  const pager = usePager(filtered, 5);
  const count = (status: GuardianLinkRow["status"]) => rows.filter((row) => row.status === status).length;

  function describe(row: GuardianLinkRow): string {
    if (row.status === "accepted") {
      if (row.verification && row.verification !== "verified") return `Linked. Guardian ${row.verification_label?.toLowerCase() ?? "is being verified"}`;
      return row.consent_given ? "Consent given and verified" : "Linked, consent withdrawn";
    }
    if (row.status === "invited") return `Waiting until ${formatDate(row.expires_at)}`;
    return STATUS[row.status].label;
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Your guardian"
        description={
          overview.is_minor
            ? "You are under 18, so a parent or guardian must agree before your registration can be approved. Invite them by email: we send them a secure link that works for 48 hours. Sending the invitation is not the same as consent: you can pay once it is sent, but you only go live once they have given consent."
            : "You are 18 or over, so you do not need a guardian. You can still link one."
        }
      />

      <StatGrid>
        <StatCard label="Guardians linked" value={count("accepted")} icon={Users} note="Can see and manage consent" tone="muted" />
        <StatCard label="Consent given" value={rows.filter((row) => row.consent_given).length} icon={ShieldCheck} note="Required while under 18" tone="success" />
        <StatCard label="Invitations open" value={count("invited")} icon={Mail} note="Links last 48 hours" tone="muted" />
        <StatCard label="Visible to clubs" value={visible ? "Yes" : "No"} icon={Eye} note={visible ? "Verified clubs can find you" : "Waiting for consent"} tone={visible ? "success" : "primary"} />
      </StatGrid>

      {!visible && overview.is_minor ? (
        <Alert>
          <AlertTitle>Your profile is hidden</AlertTitle>
          <AlertDescription>Waiting for guardian consent. Clubs cannot see you until a guardian gives it. Invite one below.</AlertDescription>
        </Alert>
      ) : null}

      <SplitGrid>
        <Panel title="Linked guardians" description="Everyone you have invited, and where each invitation stands." flush>
          <div className="flex flex-col gap-4">
            <div className="px-5">
              <ListToolbar
                search={search}
                onSearchChange={(value) => {
                  setSearch(value);
                  pager.reset();
                }}
                placeholder="Search by email"
                tabs={{
                  value: tab,
                  onChange: (value) => {
                    setTab(value);
                    pager.reset();
                  },
                  items: [
                    { value: "all", label: "All", count: rows.length },
                    { value: "accepted", label: "Linked", count: count("accepted") },
                    { value: "invited", label: "Invited", count: count("invited") },
                    { value: "expired", label: "Expired", count: count("expired") },
                  ],
                }}
              />
            </div>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-5 text-xs tracking-wide text-muted-foreground uppercase">Guardian</TableHead>
                  <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Status</TableHead>
                  <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Invited</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {pager.slice.length === 0 ? (
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={4} className="px-5 py-12">
                      <div className="flex flex-col items-center gap-2 text-center">
                        <Users className="size-6 text-muted-foreground" aria-hidden />
                        <p className="font-medium">{rows.length === 0 ? "No guardian linked yet" : "No guardians match these filters"}</p>
                        <p className="max-w-sm text-sm text-muted-foreground">
                          {rows.length === 0 ? "Invite a parent or guardian with the form. They get a secure link by email." : "Try another search or tab."}
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : null}
                {pager.slice.map((row) => (
                  <TableRow key={row.id} className="cursor-pointer" onClick={() => setDetail(row)}>
                    <TableCell className="px-5">
                      <PersonCell name={row.name ?? nameFromEmail(row.email)} subtitle={row.relationship ? `${row.relationship} · ${row.email}` : row.email} />
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS[row.status].variant}>{STATUS[row.status].label}</Badge>
                      <p className="mt-1 text-xs text-muted-foreground">{describe(row)}</p>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(row.invited_at)}</TableCell>
                    <TableCell onClick={(event) => event.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.email}`} disabled={pending}>
                            <MoreHorizontal aria-hidden />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onSelect={() => setDetail(row)}>
                            <Eye aria-hidden /> View details
                          </DropdownMenuItem>
                          {row.status === "invited" || row.status === "expired" ? (
                            <DropdownMenuItem onSelect={() => run(() => resendGuardianAction(row.id))}>
                              <RefreshCw aria-hidden /> Send again
                            </DropdownMenuItem>
                          ) : null}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive" onSelect={() => run(() => removeGuardianAction(row.id), () => setDetail(null))}>
                            <UserMinus aria-hidden /> {row.status === "invited" ? "Cancel invitation" : "Remove"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <TablePager pager={pager} noun="guardians" />
          </div>
        </Panel>

        <Panel title="Invite a guardian" description="We email them a secure link. It works for 48 hours.">
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              run(
                () => inviteGuardianAction({ name: guardianName, email, relationship, ...(relationship === "other" ? { relationship_other: other } : {}) }),
                () => {
                  setEmail("");
                  setGuardianName("");
                  setRelationship("");
                  setOther("");
                },
              );
            }}
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="guardian-name">Their full name</Label>
              <Input id="guardian-name" required minLength={2} maxLength={120} autoComplete="off" value={guardianName} onChange={(event) => setGuardianName(event.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="guardian-relationship">Their relationship to you</Label>
              <SelectField id="guardian-relationship" required value={relationship} onChange={setRelationship} options={RELATIONSHIPS} placeholder="Choose…" />
            </div>
            {relationship === "other" ? (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="guardian-other">Describe the relationship</Label>
                <Input id="guardian-other" required maxLength={80} value={other} onChange={(event) => setOther(event.target.value)} />
              </div>
            ) : null}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="guardian-email">Their email</Label>
              <InputGroup>
                <InputGroupAddon>
                  <MailPlus aria-hidden />
                </InputGroupAddon>
                <InputGroupInput id="guardian-email" type="email" required placeholder="guardian@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
              </InputGroup>
            </div>
            <Button type="submit" disabled={pending || email.trim() === "" || guardianName.trim().length < 2 || relationship === ""}>
              Send the invitation
            </Button>
            <ol className="mt-1 grid gap-2 rounded-xl bg-muted/40 p-3 text-xs leading-5 text-muted-foreground">
              {["They open the link and create an account.", "They send a photo ID and proof they are your parent or guardian.", "Our team verifies them, then their consent counts."].map((line, index) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">{index + 1}</span>
                  {line}
                </li>
              ))}
              <li className="pl-6">You can link up to three guardians.</li>
            </ol>
          </form>
        </Panel>
      </SplitGrid>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent className="gap-0 overflow-hidden rounded-3xl p-0 shadow-2xl data-[side=right]:inset-y-3 data-[side=right]:right-3 data-[side=right]:h-[calc(100%-1.5rem)] data-[side=right]:w-[calc(100%-1.5rem)] data-[side=right]:rounded-3xl data-[side=right]:border data-[side=right]:sm:max-w-xl [&>button]:text-white [&>button]:hover:bg-white/15">
          {detail ? (
            <>
              <SheetHeader className="gap-4 bg-[linear-gradient(135deg,#0b1d33_0%,#0c8348_100%)] p-8 pr-14 text-white">
                <div className="flex items-center gap-4">
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-white/15 text-xl font-bold ring-1 ring-white/25" aria-hidden>
                    {(detail.name ?? nameFromEmail(detail.email)).split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "?"}
                  </span>
                  <div className="min-w-0">
                    <SheetTitle className="truncate text-2xl text-white">{detail.name ?? nameFromEmail(detail.email)}</SheetTitle>
                    <SheetDescription className="truncate text-white/70">{detail.email}</SheetDescription>
                  </div>
                </div>
                <div>
                  <Badge variant={STATUS[detail.status].variant} className="ring-2 ring-white">{STATUS[detail.status].label}</Badge>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto bg-muted/30 px-8 py-6 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Relationship", detail.relationship ?? "-"],
                    ["Verification", detail.verification_label ?? "-"],
                    ["Consent", detail.consent_given ? "Given" : "Not given"],
                    ["Invited on", formatDate(detail.invited_at)],
                    ["Link expires", formatDate(detail.expires_at)],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-background p-4 ring-1 ring-border">
                      <p className="text-[11px] text-muted-foreground">{label}</p>
                      <p className="mt-0.5 font-semibold break-words">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 rounded-2xl border-l-4 border-primary/60 bg-background p-4 text-muted-foreground ring-1 ring-border">
                  {describe(detail)}.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t bg-background px-8 py-4">
                <Button variant="ghost" className="mr-auto" onClick={() => setDetail(null)}>Close</Button>
                {detail.status === "invited" || detail.status === "expired" ? (
                  <Button variant="outline" disabled={pending} onClick={() => run(() => resendGuardianAction(detail.id))}>
                    Send again
                  </Button>
                ) : null}
                <Button variant="destructive" disabled={pending} onClick={() => run(() => removeGuardianAction(detail.id), () => setDetail(null))}>
                  Remove
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}

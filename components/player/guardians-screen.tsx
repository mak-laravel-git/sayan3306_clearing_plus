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
import { previewToast } from "@/components/portal-ui/preview-toast";
import { SampleBadge } from "@/components/portal-ui/sample-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { GuardianLinkRow, GuardiansOverview } from "@/lib/account/api";
import { sampleGuardianLinks } from "@/lib/preview/player";

type Result = { ok: boolean; message: string };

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
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [detail, setDetail] = useState<GuardianLinkRow | null>(null);

  const sample = overview.guardians.length === 0;
  const rows = sample ? sampleGuardianLinks : overview.guardians;
  const visible = sample ? true : overview.visible;

  function run(work: () => Promise<Result>, after?: () => void, preview = false) {
    if (preview) return previewToast("This action");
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
    if (row.status === "accepted") return row.consent_given ? "Consent given" : "Linked, consent withdrawn";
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
            ? "You are under 18, so a parent or guardian must agree before clubs can see your profile. Invite them by email; their link works for 48 hours."
            : "You are 18 or over, so you do not need a guardian. You can still link one."
        }
        actions={sample ? <SampleBadge /> : undefined}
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
          <AlertDescription>Clubs cannot see you until a guardian gives consent. Invite one below.</AlertDescription>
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
                  <TableRow>
                    <TableCell colSpan={4} className="px-5 py-8 text-center text-sm text-muted-foreground">
                      No guardians match these filters.
                    </TableCell>
                  </TableRow>
                ) : null}
                {pager.slice.map((row) => (
                  <TableRow key={row.id} className="cursor-pointer" onClick={() => setDetail(row)}>
                    <TableCell className="px-5">
                      <PersonCell name={nameFromEmail(row.email)} subtitle={row.email} />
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
                            <DropdownMenuItem onSelect={() => run(() => resendGuardianAction(row.id), undefined, sample)}>
                              <RefreshCw aria-hidden /> Send again
                            </DropdownMenuItem>
                          ) : null}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive" onSelect={() => run(() => removeGuardianAction(row.id), () => setDetail(null), sample)}>
                            <UserMinus aria-hidden /> Remove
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
              run(() => inviteGuardianAction(email), () => setEmail(""));
            }}
          >
            <InputGroup>
              <InputGroupAddon>
                <MailPlus aria-hidden />
              </InputGroupAddon>
              <InputGroupInput type="email" required placeholder="guardian@example.com" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Guardian email" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton type="submit" variant="default" disabled={pending || email.trim() === ""}>
                  Send
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <p className="text-xs leading-5 text-muted-foreground">Your guardian creates an account, confirms they are your parent or guardian and gives consent. You can link up to three.</p>
          </form>
        </Panel>
      </SplitGrid>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent>
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{nameFromEmail(detail.email)}</SheetTitle>
                <SheetDescription>{detail.email}</SheetDescription>
              </SheetHeader>
              <dl className="flex flex-col gap-4 px-4 text-sm">
                {[
                  ["Status", <Badge key="s" variant={STATUS[detail.status].variant}>{STATUS[detail.status].label}</Badge>],
                  ["Consent", detail.consent_given ? "Given" : "Not given"],
                  ["Invited on", formatDate(detail.invited_at)],
                  ["Link expires", formatDate(detail.expires_at)],
                ].map(([label, value]) => (
                  <div key={String(label)} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex gap-2 px-4">
                {detail.status === "invited" || detail.status === "expired" ? (
                  <Button variant="outline" disabled={pending} onClick={() => run(() => resendGuardianAction(detail.id), undefined, sample)}>
                    Send again
                  </Button>
                ) : null}
                <Button variant="destructive" disabled={pending} onClick={() => run(() => removeGuardianAction(detail.id), () => setDetail(null), sample)}>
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

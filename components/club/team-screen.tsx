"use client";

import {
  MoreHorizontal,
  Plus,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import {
  changeMemberRoleAction,
  inviteMemberAction,
  removeMemberAction,
  resendInvitationAction,
  transferOwnershipAction,
} from "@/app/(club)/club/team/actions";
import { formatDate } from "@/components/portal-ui/format";
import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { SampleBadge } from "@/components/portal-ui/sample-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { sampleMembers, rolePermissions } from "@/lib/preview/club";
import { Panel } from "@/components/portal-ui/panel";
import { RouteReady } from "@/components/transitions/route-ready";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ClubMember } from "@/lib/clubs/types";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

type Role = "club_admin" | "club_user";
type Result = { ok: true; message: string } | { ok: false; message: string };

const ROLE_LABEL: Record<Role, string> = {
  club_admin: "Club admin",
  club_user: "Club user",
};

/**
 * The people of the club. What each action offers follows the club's rules (the
 * API enforces them): any admin invites, promotes a user and removes a user;
 * only the owner takes admin rights away, removes an admin or hands the club over.
 */
export function TeamScreen({
  members: realMembers,
  canManage,
  me,
  officialDomains,
}: {
  members: ClubMember[];
  canManage: boolean;
  me: { email: string; isOwner: boolean };
  officialDomains: string[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [invite, setInvite] = useState(false);
  const [confirm, setConfirm] = useState<{
    kind: "remove" | "owner";
    member: ClubMember;
  } | null>(null);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [role, setRole] = useState("all");

  const sample = realMembers.length === 0;
  const members = sample ? sampleMembers : realMembers;
  const filtered = useMemo(
    () =>
      members.filter(
        (member) =>
          (tab === "all" || member.status === tab) &&
          (role === "all" || member.role === role) &&
          `${member.name} ${member.email}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [members, search, tab, role],
  );
  const pager = usePager(filtered, 6);

  function run(work: () => Promise<Result>, after?: () => void) {
    if (sample) {
      previewToast("Managing the team");
      after?.();
      return;
    }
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

  const admins = members.filter(
    (member) => member.role === "club_admin" && member.status === "active",
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <RouteReady />

      <PageHeader
        eyebrow="Club"
        title="Team"
        description={
          canManage
            ? "Invite Club Admins and Club Users. Everyone confirms their email, sets a password, and completes 2FA before access is unlocked."
            : "Club Admins and Club Users with portal access. Your Club Admin manages who is here; 2FA is required for every account."
        }
        actions={
          canManage ? (
            <>
              {sample ? <SampleBadge /> : null}
              <Button onClick={() => setInvite(true)}>
                <Plus data-icon="inline-start" aria-hidden />
                Invite someone
              </Button>
            </>
          ) : sample ? (
            <SampleBadge />
          ) : undefined
        }
      />

      <StatGrid>
        <StatCard
          label="People"
          value={members.length}
          icon={Users}
          note="With access to the club"
          tone="muted"
        />
        <StatCard
          label="Admins"
          value={admins}
          icon={ShieldCheck}
          note="Can manage the team"
          tone="primary"
        />
        <StatCard
          label="Invitations open"
          value={members.filter((member) => member.status === "invited").length}
          icon={UserPlus}
          note="Waiting to accept"
          tone="muted"
        />
        <StatCard
          label="Two-factor on"
          value={members.filter((member) => member.two_factor_enabled).length}
          icon={UserCheck}
          note={`of ${members.length} people`}
          tone="success"
        />
      </StatGrid>

      <SplitGrid>
        <Panel title="Club members" flush>
          <div className="flex flex-col gap-4">
            <div className="px-5">
              <ListToolbar
                search={search}
                onSearchChange={(value) => {
                  setSearch(value);
                  pager.reset();
                }}
                placeholder="Search name or email"
                tabs={{
                  value: tab,
                  onChange: (value) => {
                    setTab(value);
                    pager.reset();
                  },
                  items: [
                    { value: "all", label: "All", count: members.length },
                    {
                      value: "active",
                      label: "Active",
                      count: members.filter(
                        (member) => member.status === "active",
                      ).length,
                    },
                    {
                      value: "invited",
                      label: "Invited",
                      count: members.filter(
                        (member) => member.status === "invited",
                      ).length,
                    },
                  ],
                }}
                filters={[
                  {
                    id: "role",
                    label: "Role",
                    value: role,
                    onChange: (value) => {
                      setRole(value);
                      pager.reset();
                    },
                    options: [
                      { value: "all", label: "All roles" },
                      { value: "club_admin", label: "Club Admin" },
                      { value: "club_user", label: "Club User" },
                    ],
                  },
                ]}
              />
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="px-5">Person</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">Two-factor</TableHead>
                  <TableHead className="hidden md:table-cell">Joined</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {pager.slice.map((member) => {
                  const mine = member.email === me.email;
                  const target = member.role === "club_admin";
                  // What this person (me) may do to this row; the API makes the final decision.
                  const canRole =
                    canManage &&
                    !mine &&
                    !member.is_owner &&
                    (target ? me.isOwner : true);
                  const canRemove =
                    canManage &&
                    !mine &&
                    !member.is_owner &&
                    (target ? me.isOwner : true) &&
                    !(target && admins <= 1);
                  const canHandOver =
                    me.isOwner && !mine && member.status === "active" && target;

                  return (
                    <TableRow key={member.id}>
                      <TableCell className="px-5">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {initials(member.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <div className="font-medium whitespace-normal">
                              {member.name}{" "}
                              {mine ? (
                                <span className="text-xs font-normal text-muted-foreground">
                                  (you)
                                </span>
                              ) : null}
                            </div>
                            <div className="text-xs whitespace-normal text-muted-foreground">
                              {member.email}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {member.role_label}
                        {member.is_owner ? (
                          <Badge variant="outline" className="ml-2">
                            Owner
                          </Badge>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        {member.status === "invited" ? (
                          <Badge variant="secondary">Invited</Badge>
                        ) : (
                          <Badge variant="success">Active</Badge>
                        )}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">
                        {member.two_factor_enabled ? "On" : "Off"}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">
                        {formatDate(member.joined_at ?? member.invited_at)}
                      </TableCell>
                      <TableCell className="text-right">
                        {canManage &&
                        (canRole ||
                          canRemove ||
                          canHandOver ||
                          member.status === "invited") ? (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${member.name}`}
                                disabled={pending}
                              >
                                <MoreHorizontal aria-hidden />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {canRole && member.role === "club_user" ? (
                                <DropdownMenuItem
                                  onSelect={() =>
                                    run(() =>
                                      changeMemberRoleAction(
                                        member.id,
                                        "club_admin",
                                      ),
                                    )
                                  }
                                >
                                  Make admin
                                </DropdownMenuItem>
                              ) : null}
                              {canRole && member.role === "club_admin" ? (
                                <DropdownMenuItem
                                  onSelect={() =>
                                    run(() =>
                                      changeMemberRoleAction(
                                        member.id,
                                        "club_user",
                                      ),
                                    )
                                  }
                                >
                                  Make user
                                </DropdownMenuItem>
                              ) : null}
                              {member.status === "invited" ? (
                                <DropdownMenuItem
                                  onSelect={() =>
                                    run(() => resendInvitationAction(member.id))
                                  }
                                >
                                  Send invitation again
                                </DropdownMenuItem>
                              ) : null}
                              {canHandOver ? (
                                <DropdownMenuItem
                                  onSelect={() =>
                                    setConfirm({ kind: "owner", member })
                                  }
                                >
                                  Hand the club over…
                                </DropdownMenuItem>
                              ) : null}
                              {canRemove ? <DropdownMenuSeparator /> : null}
                              {canRemove ? (
                                <DropdownMenuItem
                                  variant="destructive"
                                  onSelect={() =>
                                    setConfirm({ kind: "remove", member })
                                  }
                                >
                                  Remove from club…
                                </DropdownMenuItem>
                              ) : null}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ) : null}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <TablePager pager={pager} noun="people" />
          </div>
        </Panel>

        <Panel
          title="Roles and permissions"
          description="What each role can do on the platform."
        >
          <ul className="flex flex-col gap-3 text-sm">
            <li className="grid grid-cols-[1fr_auto_auto] gap-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              <span>Permission</span>
              <span className="w-12 text-center">Admin</span>
              <span className="w-12 text-center">User</span>
            </li>
            {rolePermissions.map((row) => (
              <li
                key={row.permission}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-t border-slate-100 pt-3"
              >
                <span>{row.permission}</span>
                <span className="w-12 text-center">
                  {row.admin ? "✓" : "—"}
                </span>
                <span className="w-12 text-center">{row.user ? "✓" : "—"}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>

      <InviteDialog
        open={invite}
        onClose={() => setInvite(false)}
        pending={pending}
        domains={officialDomains}
        onSubmit={(values) =>
          run(
            () => inviteMemberAction(values),
            () => setInvite(false),
          )
        }
      />

      <Dialog
        open={confirm !== null}
        onOpenChange={(next) => !next && setConfirm(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {confirm?.kind === "owner"
                ? "Hand the club over?"
                : "Remove from the club?"}
            </DialogTitle>
            <DialogDescription>
              {confirm?.kind === "owner"
                ? `${confirm.member.name} becomes the owner of the club. You stay an admin but can no longer remove admins or hand the club over.`
                : `${confirm?.member.name} loses access to the club at once, and every session of theirs ends.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setConfirm(null)}
              disabled={pending}
            >
              Cancel
            </Button>
            <Button
              variant={confirm?.kind === "remove" ? "destructive" : "default"}
              disabled={pending}
              onClick={() =>
                confirm &&
                run(
                  () =>
                    confirm.kind === "owner"
                      ? transferOwnershipAction(confirm.member.id)
                      : removeMemberAction(confirm.member.id),
                  () => setConfirm(null),
                )
              }
            >
              {confirm?.kind === "owner" ? "Hand over" : "Remove"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function InviteDialog({
  open,
  onClose,
  pending,
  domains,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  pending: boolean;
  domains: string[];
  onSubmit: (values: { name: string; email: string; role: string }) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("club_user");

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite someone</DialogTitle>
          <DialogDescription>
            {domains.length > 0
              ? `Use a club email address (${domains.map((domain) => `@${domain}`).join(", ")}).`
              : "Your club has no official email domain, so the Clearing+ team has to add new people. Contact them."}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({ name, email, role });
          }}
        >
          <div className="space-y-2">
            <label htmlFor="invite-name" className="text-sm font-medium">
              Name
            </label>
            <Input
              id="invite-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="invite-email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="invite-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="invite-role" className="text-sm font-medium">
              Role
            </label>
            <Select
              value={role}
              onValueChange={(value) => setRole(value as Role)}
            >
              <SelectTrigger id="invite-role" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(ROLE_LABEL) as Role[]).map((value) => (
                  <SelectItem key={value} value={value}>
                    {ROLE_LABEL[value]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={pending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={pending || !name || !email}>
              {pending ? "Sending…" : "Send invitation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

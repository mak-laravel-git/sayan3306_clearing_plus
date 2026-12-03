"use client";

import {
  Bell,
  Briefcase,
  CalendarCheck,
  ClipboardList,
  FileText,
  Handshake,
  MessageSquare,
  ShieldAlert,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { TransitionLink as Link } from "@/components/transitions/transition-link";

import {
  ManagedList,
  StatusPill,
  type ListFilter,
  type ListTab,
} from "@/components/portal-ui/managed-list";
import { PageHeader } from "@/components/portal-ui/page-header";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type {
  PlayerDecisionState,
  PpmClaim,
  PpmCvDraft,
  PpmIntro,
  PpmJobCandidate,
  PpmNotification,
  PpmSafeguardingCase,
  PpmThread,
  PpmTrialRow,
} from "@/lib/preview/ppm";

type Stat = {
  label: string;
  value: string | number;
  note?: string;
  icon: LucideIcon;
};

function Screen({
  title,
  description,
  primary,
  stats,
  children,
}: {
  title: string;
  description: string;
  primary: string;
  stats: Stat[];
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Placement Manager"
        title={title}
        description={description}
        actions={
          <>
            <PreviewBadge />
            <Button onClick={() => previewToast(primary)}>{primary}</Button>
          </>
        }
      />
      <StatGrid>
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            note={stat.note}
            icon={stat.icon}
            tone="muted"
          />
        ))}
      </StatGrid>
      {children}
    </div>
  );
}

const statusTabs = <T,>(
  get: (row: T) => string,
  values: string[],
): ListTab<T>[] => [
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
): ListFilter<T> => ({ key, label, options: [...new Set(rows.map(get))], get });
const n = <T,>(rows: T[], test: (row: T) => boolean) =>
  rows.filter(test).length;

const CLAIM_TONES = {
  Submitted: "neutral",
  "PPM Review": "warning",
  Discussion: "soft",
  Declined: "destructive",
} as const;

export function PpmClaimsScreen({
  rows,
  mine = false,
}: {
  rows: PpmClaim[];
  mine?: boolean;
}) {
  const list = mine
    ? rows.filter((row) => row.assignee === "Sarah Okafor")
    : rows;
  const [decisions, setDecisions] = useState<
    Record<string, PlayerDecisionState>
  >({
    "CLM-2038": "Accepted",
    "CLM-2019": "Hold",
  });

  function recordDecision(
    id: string,
    decision: Exclude<PlayerDecisionState, null>,
  ) {
    setDecisions((current) => ({ ...current, [id]: decision }));
    previewToast(`Recorded ${decision} for ${id} (preview)`);
  }

  return (
    <Screen
      title={mine ? "Assigned Claims" : "Claim Review Queue"}
      description={
        mine
          ? "Claims assigned to you, oldest first. Record Accept, Hold or Decline after the player decides."
          : "Credibility checks before players are contacted. Assign, review, then record Accept / Hold / Decline."
      }
      primary={mine ? "Open review queue" : "Assign to me"}
      stats={[
        {
          label: mine ? "Assigned to me" : "In the queue",
          value: list.length,
          note: "Claims",
          icon: ClipboardList,
        },
        {
          label: "Awaiting review",
          value: n(list, (r) => r.status === "PPM Review"),
          note: "Credibility checks",
          icon: Handshake,
        },
        {
          label: "Unassigned",
          value: n(list, (r) => r.assignee === "Unassigned"),
          note: "Needs an owner",
          icon: UserCheck,
        },
        {
          label: "In discussion",
          value: n(list, (r) => r.status === "Discussion"),
          note: "Player contacted",
          icon: MessageSquare,
        },
      ]}
    >
      <ManagedList
        title={mine ? "My Claims" : "Needs review"}
        rows={list}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.id} ${r.player} ${r.club}`}
        searchPlaceholder="Search claim, player or club"
        tabs={statusTabs(
          (r: PpmClaim) => r.status,
          ["Submitted", "PPM Review", "Discussion", "Declined"],
        )}
        filters={[
          uniq("Any club", "club", (r: PpmClaim) => r.club, list),
          uniq("Any stage", "stage", (r: PpmClaim) => r.stage, list),
        ]}
        columns={[
          {
            key: "id",
            header: "Claim",
            cell: (r) => <Link href={`/ppm/claims/${r.id}`} className="font-semibold text-primary underline-offset-4 hover:underline">{r.id}</Link>,
          },
          {
            key: "player",
            header: "Player",
            cell: (r) => (
              <PersonCell name={r.player} subtitle={`← ${r.club}`} />
            ),
          },
          { key: "stage", header: "Stage", cell: (r) => r.stage },
          { key: "assignee", header: "Assigned to", cell: (r) => r.assignee },
          { key: "opened", header: "Opened", cell: (r) => r.opened },
          {
            key: "decision",
            header: "Player decision",
            cell: (r) =>
              decisions[r.id] ? (
                <Badge
                  variant={
                    decisions[r.id] === "Accepted"
                      ? "success"
                      : decisions[r.id] === "Hold"
                        ? "warning"
                        : "destructive"
                  }
                >
                  {decisions[r.id]}
                </Badge>
              ) : (
                <span className="text-muted-foreground">—</span>
              ),
          },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={CLAIM_TONES} />,
          },
        ]}
        actions={() => [
          { label: "Assign to me" },
          { label: "Decline", destructive: true, separatorBefore: true },
        ]}
        detail={(r) => ({
          title: `${r.id} · ${r.player}`,
          description: `${r.stage} from ${r.club}`,
          fields: [
            { label: "Status", value: r.status },
            { label: "Assigned to", value: r.assignee },
            { label: "Opened", value: r.opened },
            { label: "Club", value: r.club },
            {
              label: "Player decision",
              value: decisions[r.id] ?? "Not recorded",
            },
          ],
          footer: (
            <div className="flex flex-col gap-3">
              <Button asChild variant="outline"><Link href={`/ppm/claims/${r.id}`}>Open Claim review</Link></Button>
              <p className="text-xs text-muted-foreground">
                Record the player&apos;s decision (local preview state).
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() => recordDecision(r.id, "Accepted")}
                >
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => recordDecision(r.id, "Hold")}
                >
                  Hold (up to 7 days)
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => recordDecision(r.id, "Declined")}
                >
                  Decline
                </Button>
              </div>
            </div>
          ),
        })}
      />
    </Screen>
  );
}

const THREAD_TONES = {
  "Awaiting reply": "warning",
  Replied: "success",
  "Follow up": "soft",
} as const;

export function PpmCrmScreen({ rows }: { rows: PpmThread[] }) {
  return (
    <Screen
      title="Communication CRM"
      description="Player, club and guardian threads."
      primary="New message"
      stats={[
        { label: "Open threads", value: rows.length, icon: MessageSquare },
        {
          label: "Awaiting reply",
          value: n(rows, (r) => r.status === "Awaiting reply"),
          icon: Bell,
        },
        {
          label: "Follow ups",
          value: n(rows, (r) => r.status === "Follow up"),
          icon: ClipboardList,
        },
        {
          label: "Clubs in contact",
          value: n(rows, (r) => r.role === "Club"),
          icon: Users,
        },
      ]}
    >
      <ManagedList
        title="Threads"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.contact} ${r.subject}`}
        searchPlaceholder="Search contact or subject"
        tabs={statusTabs(
          (r: PpmThread) => r.role,
          ["Player", "Club", "Guardian"],
        )}
        filters={[
          uniq("Any status", "status", (r: PpmThread) => r.status, rows),
        ]}
        columns={[
          {
            key: "contact",
            header: "Contact",
            cell: (r) => <PersonCell name={r.contact} subtitle={r.role} />,
          },
          { key: "subject", header: "Subject", cell: (r) => r.subject },
          { key: "owner", header: "Owner", cell: (r) => r.owner },
          { key: "last", header: "Last message", cell: (r) => r.last },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={THREAD_TONES} />,
          },
        ]}
        actions={() => [
          { label: "Open thread" },
          { label: "Mark as follow up" },
        ]}
      />
    </Screen>
  );
}

const TRIAL_TONES = {
  Scheduled: "soft",
  Completed: "neutral",
  Placed: "success",
  Cancelled: "destructive",
} as const;

export function PpmTrialsScreen({ rows }: { rows: PpmTrialRow[] }) {
  return (
    <Screen
      title="Trials"
      description="Scheduled, completed and cancelled trials for your players."
      primary="Schedule trial"
      stats={[
        { label: "Trials", value: rows.length, icon: CalendarCheck },
        {
          label: "Scheduled",
          value: n(rows, (r) => r.status === "Scheduled"),
          note: "Upcoming",
          icon: CalendarCheck,
        },
        {
          label: "Placed",
          value: n(rows, (r) => r.status === "Placed"),
          note: "Offer accepted",
          icon: UserCheck,
        },
        {
          label: "Cancelled",
          value: n(rows, (r) => r.status === "Cancelled"),
          icon: ShieldAlert,
        },
      ]}
    >
      <ManagedList
        title="All trials"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.id} ${r.player} ${r.club}`}
        searchPlaceholder="Search player or club"
        tabs={statusTabs(
          (r: PpmTrialRow) => r.status,
          ["Scheduled", "Completed", "Placed", "Cancelled"],
        )}
        filters={[uniq("Any club", "club", (r: PpmTrialRow) => r.club, rows)]}
        columns={[
          {
            key: "id",
            header: "Trial",
            cell: (r) => <span className="font-medium">{r.id}</span>,
          },
          {
            key: "player",
            header: "Player",
            cell: (r) => <PersonCell name={r.player} subtitle={r.club} />,
          },
          { key: "date", header: "Date", cell: (r) => r.date },
          { key: "venue", header: "Venue", cell: (r) => r.venue },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={TRIAL_TONES} />,
          },
        ]}
        actions={() => [
          { label: "Reschedule" },
          { label: "Record outcome" },
          { label: "Cancel trial", destructive: true, separatorBefore: true },
        ]}
      />
    </Screen>
  );
}

const KIND_TONES = {
  Claim: "soft",
  Safeguarding: "destructive",
  "Job+": "success",
  System: "neutral",
} as const;

export function PpmNotificationsScreen({ rows }: { rows: PpmNotification[] }) {
  return (
    <Screen
      title="Notifications"
      description="Queue alerts and reminders."
      primary="Mark all as read"
      stats={[
        {
          label: "Unread",
          value: n(rows, (r) => r.status === "Unread"),
          icon: Bell,
        },
        {
          label: "Claims",
          value: n(rows, (r) => r.kind === "Claim"),
          icon: Handshake,
        },
        {
          label: "Safeguarding",
          value: n(rows, (r) => r.kind === "Safeguarding"),
          icon: ShieldAlert,
        },
        {
          label: "Job+",
          value: n(rows, (r) => r.kind === "Job+"),
          icon: Briefcase,
        },
      ]}
    >
      <ManagedList
        title="Inbox"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.title} ${r.detail}`}
        tabs={statusTabs((r: PpmNotification) => r.status, ["Unread", "Read"])}
        filters={[
          uniq("Any type", "kind", (r: PpmNotification) => r.kind, rows),
        ]}
        columns={[
          {
            key: "title",
            header: "Notification",
            cell: (r) => (
              <div>
                <p className="font-semibold">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.detail}</p>
              </div>
            ),
          },
          {
            key: "kind",
            header: "Type",
            cell: (r) => <StatusPill status={r.kind} tones={KIND_TONES} />,
          },
          { key: "time", header: "When", cell: (r) => r.time },
          {
            key: "status",
            header: "",
            cell: (r) =>
              r.status === "Unread" ? (
                <Badge variant="default">New</Badge>
              ) : null,
          },
        ]}
        actions={() => [{ label: "Open" }, { label: "Mark as read" }]}
      />
    </Screen>
  );
}

const PRIORITY_TONES = {
  High: "destructive",
  Medium: "warning",
  Low: "neutral",
} as const;
const CASE_TONES = {
  Open: "destructive",
  "In review": "warning",
  Closed: "success",
} as const;

export function PpmSafeguardingScreen({
  rows,
}: {
  rows: PpmSafeguardingCase[];
}) {
  return (
    <Screen
      title="Safeguarding"
      description="Concerns about players under 18. Safeguarding lead sample: Alastair Reid. PPMs (e.g. Priya Shah) own placement work, not the lead role."
      primary="Raise concern"
      stats={[
        { label: "Cases", value: rows.length, icon: ShieldAlert },
        {
          label: "Open",
          value: n(rows, (r) => r.status === "Open"),
          icon: ShieldAlert,
        },
        {
          label: "High priority",
          value: n(rows, (r) => r.priority === "High"),
          icon: Bell,
        },
        {
          label: "Closed",
          value: n(rows, (r) => r.status === "Closed"),
          icon: UserCheck,
        },
      ]}
    >
      <ManagedList
        title="Cases"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.id} ${r.subject} ${r.summary}`}
        tabs={statusTabs(
          (r: PpmSafeguardingCase) => r.status,
          ["Open", "In review", "Closed"],
        )}
        filters={[
          uniq(
            "Any priority",
            "priority",
            (r: PpmSafeguardingCase) => r.priority,
            rows,
          ),
        ]}
        columns={[
          {
            key: "id",
            header: "Case",
            cell: (r) => <span className="font-medium">{r.id}</span>,
          },
          {
            key: "subject",
            header: "Player",
            cell: (r) => <PersonCell name={r.subject} subtitle={r.summary} />,
          },
          {
            key: "priority",
            header: "Priority",
            cell: (r) => (
              <StatusPill status={r.priority} tones={PRIORITY_TONES} />
            ),
          },
          { key: "owner", header: "Owner", cell: (r) => r.owner },
          { key: "raised", header: "Raised", cell: (r) => r.raised },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={CASE_TONES} />,
          },
        ]}
        actions={() => [{ label: "Start review" }, { label: "Close case" }]}
      />
    </Screen>
  );
}

const ELIG_TONES = {
  Eligible: "success",
  "Check needed": "warning",
  "Not eligible": "destructive",
} as const;

export function PpmCandidatesScreen({ rows }: { rows: PpmJobCandidate[] }) {
  return (
    <Screen
      title="Job+ Candidate Review"
      description="For the Job+ Placement Manager (JPM): candidate eligibility checks."
      primary="Review next"
      stats={[
        { label: "Candidates", value: rows.length, icon: Users },
        {
          label: "Eligible",
          value: n(rows, (r) => r.eligibility === "Eligible"),
          icon: UserCheck,
        },
        {
          label: "Check needed",
          value: n(rows, (r) => r.eligibility === "Check needed"),
          icon: ClipboardList,
        },
        {
          label: "Not eligible",
          value: n(rows, (r) => r.eligibility === "Not eligible"),
          icon: ShieldAlert,
        },
      ]}
    >
      <ManagedList
        title="Candidates"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.name} ${r.role} ${r.location}`}
        tabs={statusTabs(
          (r: PpmJobCandidate) => r.eligibility,
          ["Eligible", "Check needed", "Not eligible"],
        )}
        filters={[
          uniq("Any role", "role", (r: PpmJobCandidate) => r.role, rows),
        ]}
        columns={[
          {
            key: "name",
            header: "Candidate",
            cell: (r) => <PersonCell name={r.name} subtitle={r.location} />,
          },
          { key: "role", header: "Role", cell: (r) => r.role },
          { key: "submitted", header: "Submitted", cell: (r) => r.submitted },
          {
            key: "elig",
            header: "Eligibility",
            cell: (r) => (
              <StatusPill status={r.eligibility} tones={ELIG_TONES} />
            ),
          },
        ]}
        actions={() => [
          { label: "Mark eligible" },
          { label: "Request more information" },
          {
            label: "Mark not eligible",
            destructive: true,
            separatorBefore: true,
          },
        ]}
      />
    </Screen>
  );
}

const CV_TONES = {
  "Ready for review": "warning",
  Approved: "success",
  "Changes requested": "destructive",
} as const;

export function PpmCvDraftsScreen({ rows }: { rows: PpmCvDraft[] }) {
  return (
    <Screen
      title="AI CV Draft Review"
      description="For the Job+ Placement Manager (JPM): review AI-drafted CVs before they are shared with employers."
      primary="Review next"
      stats={[
        { label: "Drafts", value: rows.length, icon: FileText },
        {
          label: "Ready for review",
          value: n(rows, (r) => r.status === "Ready for review"),
          icon: ClipboardList,
        },
        {
          label: "Approved",
          value: n(rows, (r) => r.status === "Approved"),
          icon: UserCheck,
        },
        {
          label: "Avg. quality score",
          value: Math.round(
            rows.reduce((sum, r) => sum + r.score, 0) /
              Math.max(rows.length, 1),
          ),
          icon: FileText,
        },
      ]}
    >
      <ManagedList
        title="Drafts"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.name} ${r.role}`}
        tabs={statusTabs(
          (r: PpmCvDraft) => r.status,
          ["Ready for review", "Approved", "Changes requested"],
        )}
        columns={[
          {
            key: "name",
            header: "Candidate",
            cell: (r) => <PersonCell name={r.name} subtitle={r.role} />,
          },
          { key: "generated", header: "Generated", cell: (r) => r.generated },
          {
            key: "score",
            header: "Quality",
            cell: (r) => <span className="font-medium">{r.score}/100</span>,
          },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={CV_TONES} />,
          },
        ]}
        actions={() => [
          { label: "Open draft" },
          { label: "Approve" },
          { label: "Request changes" },
        ]}
      />
    </Screen>
  );
}

const INTRO_TONES = {
  Requested: "warning",
  Approved: "soft",
  Declined: "destructive",
  Introduced: "success",
} as const;

export function PpmIntroductionsScreen({ rows }: { rows: PpmIntro[] }) {
  return (
    <Screen
      title="Introductions & Hires"
      description="For the Job+ Placement Manager (JPM): employer introduction requests and hires for Job+ candidates."
      primary="New introduction"
      stats={[
        { label: "Requests", value: rows.length, icon: Briefcase },
        {
          label: "To decide",
          value: n(rows, (r) => r.status === "Requested"),
          icon: ClipboardList,
        },
        {
          label: "Introduced",
          value: n(rows, (r) => r.status === "Introduced"),
          icon: UserCheck,
        },
        {
          label: "Declined",
          value: n(rows, (r) => r.status === "Declined"),
          icon: ShieldAlert,
        },
      ]}
    >
      <ManagedList
        title="Requests"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.candidate} ${r.employer} ${r.role}`}
        tabs={statusTabs(
          (r: PpmIntro) => r.status,
          ["Requested", "Approved", "Introduced", "Declined"],
        )}
        filters={[
          uniq("Any employer", "employer", (r: PpmIntro) => r.employer, rows),
        ]}
        columns={[
          {
            key: "candidate",
            header: "Candidate",
            cell: (r) => <PersonCell name={r.candidate} subtitle={r.role} />,
          },
          { key: "employer", header: "Employer", cell: (r) => r.employer },
          { key: "requested", header: "Requested", cell: (r) => r.requested },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={INTRO_TONES} />,
          },
        ]}
        actions={() => [
          { label: "Approve" },
          { label: "Decline", destructive: true },
        ]}
      />
    </Screen>
  );
}

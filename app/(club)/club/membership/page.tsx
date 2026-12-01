import { Award, CalendarClock, FileCheck2, Gift } from "lucide-react";

import { TermsBanner } from "@/components/club/terms-banner";
import { formatDate } from "@/components/portal-ui/format";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { hasPermission, requirePermission } from "@/lib/auth/dal";
import { getOwnClub } from "@/lib/clubs/club";
import { formatMoney } from "@/lib/clubs/types";
import { previewMembershipRows } from "@/lib/preview/club";

export default async function ClubMembershipPage() {
  const user = await requirePermission("club.view", "club");
  const club = await getOwnClub();
  const credits = club.credits;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club"
        title="Club Membership"
        description="Founding licence credit (equal to first-year league fee), £100 Claim credit (60 days from activation), and Club Terms including anti-circumvention."
        actions={<PreviewBadge />}
      />

      <TermsBanner
        version={
          club.terms.needs_acceptance ? club.terms.current_version : null
        }
        canAccept={hasPermission(user, "club.terms.accept")}
      />

      <StatGrid>
        <StatCard
          label="Membership"
          value={club.status === "active" ? "Active" : "Pending"}
          icon={Award}
          note={
            club.founding_member ? "Founding Welfare Club" : "Standard licence"
          }
          tone="success"
        />
        <StatCard
          label="Renews"
          value="Oct 2026"
          icon={CalendarClock}
          note="Annual licence"
          tone="muted"
        />
        <StatCard
          label="Credits"
          value={credits.length || previewMembershipRows.length - 1}
          icon={Gift}
          note="Granted or applied"
          tone="primary"
        />
        <StatCard
          label="Terms version"
          value={club.terms.accepted_version ?? "—"}
          icon={FileCheck2}
          note={
            club.terms.accepted_at
              ? `Accepted ${formatDate(club.terms.accepted_at)}`
              : "Not yet accepted"
          }
          tone="muted"
        />
      </StatGrid>

      <SplitGrid>
        <Panel
          title={credits.length ? "Credits and licence" : "Membership"}
          flush
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-5">Item</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {credits.length
                ? credits.map((credit) => (
                    <TableRow key={credit.type}>
                      <TableCell className="px-5 font-medium">
                        {credit.label}{" "}
                        {credit.amount_minor !== null ? (
                          <span className="text-muted-foreground">
                            ·{" "}
                            {formatMoney(credit.amount_minor, credit.currency)}
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            credit.status === "granted" ||
                            credit.status === "applied"
                              ? "success"
                              : "neutral"
                          }
                        >
                          {credit.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {credit.expires_at
                          ? `Expires ${formatDate(credit.expires_at)}`
                          : "No expiry"}
                      </TableCell>
                    </TableRow>
                  ))
                : previewMembershipRows.map((row) => (
                    <TableRow key={row.item}>
                      <TableCell className="px-5 font-medium">
                        {row.item}
                      </TableCell>
                      <TableCell>
                        <Badge variant="soft">{row.status}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.updated}
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </Panel>

        <Panel
          title="Club Terms"
          description="Anti-circumvention is included. Version, date and acceptor are recorded."
        >
          <dl className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Accepted version</dt>
              <dd className="font-medium">
                {club.terms.accepted_version ?? "—"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Latest version</dt>
              <dd className="font-medium">
                {club.terms.current_version ?? "—"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Accepted on</dt>
              <dd className="font-medium">
                {formatDate(club.terms.accepted_at)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Accepted by</dt>
              <dd className="font-medium">Club Admin (recorded)</dd>
            </div>
          </dl>
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-950 ring-1 ring-amber-200">
            Clubs must not approach players directly. All contact goes through
            the Player Placement Manager. Direct approaches breach the Club
            Terms.
          </p>
          <p className="mt-4 mb-1 text-xs text-muted-foreground">
            Licence year elapsed
          </p>
          <Progress value={58} />
          <Button variant="outline" className="mt-5 w-full">
            Download terms (PDF)
          </Button>
        </Panel>
      </SplitGrid>
    </div>
  );
}

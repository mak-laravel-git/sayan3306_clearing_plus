"use client";

import { Handshake, Plus } from "lucide-react";
import { useState } from "react";

import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  claimsByStage,
  previewClaims,
  type PreviewClaim,
} from "@/lib/preview/club";
import { clubPlayerLabel, claimRevealsName, playerInitials } from "@/lib/clubs/player-label";

const decisionVariant: Record<
  PreviewClaim["decision"],
  "success" | "warning" | "destructive" | "neutral"
> = {
  Accepted: "success",
  Hold: "warning",
  Declined: "destructive",
  "Awaiting player": "neutral",
};

export function ClaimsScreen() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = previewClaims.filter(
    (claim) =>
      (stage === "all" || claim.stage === stage) &&
      `${claim.id} ${clubPlayerLabel(claim.player, claimRevealsName(claim.stage))} ${claim.contractType}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club"
        title="My Claims"
        description="Track submitted Claims. Player decisions show as status badges — Accept, Hold or Declined — recorded by the PPM."
        actions={
          <>
            <PreviewBadge />
            <Button onClick={() => setOpen(true)}>
              <Plus data-icon="inline-start" aria-hidden /> New Claim
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard
          label="Total Claims"
          value={previewClaims.length}
          icon={Handshake}
        />
        <StatCard
          label="In PPM review"
          value={
            claimsByStage.find((s) => s.stage === "PPM Review")?.count ?? 0
          }
          tone="muted"
        />
        <StatCard
          label="Approved"
          value={claimsByStage.find((s) => s.stage === "Approved")?.count ?? 0}
          tone="success"
        />
        <StatCard
          label="Player accepted"
          value={previewClaims.filter((c) => c.decision === "Accepted").length}
          tone="muted"
        />
      </StatGrid>

      <SplitGrid>
        <Panel
          title="Claims"
          description="Decision badges are read-only in the club portal."
          flush
        >
          <div className="flex flex-col gap-4">
            <div className="px-5 pt-2">
              <ListToolbar
                search={search}
                onSearchChange={setSearch}
                placeholder="Search Claims"
                filters={[
                  {
                    id: "stage",
                    label: "Stage",
                    value: stage,
                    onChange: setStage,
                    options: [
                      { value: "all", label: "All stages" },
                      ...claimsByStage.map((row) => ({
                        value: row.stage,
                        label: row.stage,
                      })),
                    ],
                  },
                ]}
              />
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Claim</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead className="hidden md:table-cell">Contract</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead className="hidden md:table-cell">Player decision</TableHead>
                  <TableHead className="hidden md:table-cell">Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell className="font-medium">{claim.id}</TableCell>
                    <TableCell>{clubPlayerLabel(claim.player, claimRevealsName(claim.stage))}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {claim.contractType}
                      <span className="block text-xs">
                        {claim.proposedLength} · {claim.proposedValue}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="soft">{claim.stage}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant={decisionVariant[claim.decision]}>
                        {claim.decision}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {claim.updated}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Panel>
        <Panel title="Claims by stage">
          <ul className="space-y-2 text-sm">
            {claimsByStage.map((row) => (
              <li
                key={row.stage}
                className="flex justify-between rounded-lg bg-muted/60 px-3 py-2"
              >
                <span>{row.stage}</span>
                <span className="font-semibold">{row.count}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Submit a Claim</SheetTitle>
            <SheetDescription>
              Indicative offer details for the PPM. Contact stays hidden until
              introduction.
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4">
            <div className="space-y-2">
              <Label htmlFor="claim-player">Player</Label>
              <Select defaultValue="jordan">
                <SelectTrigger id="claim-player">
                  <SelectValue placeholder="Select player" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jordan">{playerInitials("Jordan Ellis")}</SelectItem>
                  <SelectItem value="kai">{playerInitials("Kai Mensah")}</SelectItem>
                  <SelectItem value="theo">{playerInitials("Theo Asante")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="claim-contract">Contract type</Label>
              <Select defaultValue="semi">
                <SelectTrigger id="claim-contract">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="scholarship">Scholarship</SelectItem>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="semi">Semi-professional</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="claim-length">Proposed length</Label>
              <Input id="claim-length" defaultValue="2 years" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="claim-value">
                Proposed first-year salary / value
              </Label>
              <Input id="claim-value" defaultValue="£18,000" />
            </div>
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-950 ring-1 ring-amber-200">
              Do not approach the player directly. Submitting a Claim routes
              everything through the PPM.
            </p>
          </div>
          <SheetFooter>
            <Button
              onClick={() => {
                previewToast("Claim submitted (preview)");
                setOpen(false);
              }}
            >
              Submit Claim
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}

"use client";

import { Activity, Camera, Check, Eye, Goal, Pencil, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PersonCell, initialsOf } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { DataTable } from "@/components/portal-ui/data-table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { playerProfile as profile, profileAttributes, profileCompletion, profileSections, type ClubHistoryEntry } from "@/lib/preview/player";

export function ProfileScreen() {
  const [editing, setEditing] = useState<string | null>(null);
  const done = profileCompletion.filter((item) => item.done).length;
  const percent = Math.round((done / profileCompletion.length) * 100);
  const section = profileSections.find((item) => item.id === editing);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="My Football Profile"
        description="Career history, positions, attributes and profile photo, as verified clubs see them."
        actions={
          <>
            <PreviewBadge />
            <Button variant="outline" onClick={() => previewToast("Previewing your public profile")}>
              <Eye data-icon="inline-start" aria-hidden /> View as club
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard label="Appearances" value={profile.stats.appearances} icon={Activity} note="This season" tone="muted" />
        <StatCard label="Goals" value={profile.stats.goals} icon={Goal} note="This season" tone="success" />
        <StatCard label="Assists" value={profile.stats.assists} note="This season" tone="muted" />
        <StatCard label="Profile views" value={profile.stats.profileViews} icon={Eye} note="▲ 24% vs last month" tone="primary" trend={profile.stats.trend} />
      </StatGrid>

      <SplitGrid>
        <Tabs defaultValue="overview" className="gap-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="attributes">Attributes</TabsTrigger>
            <TabsTrigger value="career">Career</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Panel title="Player details" description="Visible to verified clubs once your profile is published." action={<Button size="sm" variant="outline" onClick={() => setEditing("physical")}><Pencil data-icon="inline-start" aria-hidden />Edit</Button>}>
              <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {[
                  ["Position", profile.position],
                  ["Secondary position", profile.secondaryPosition],
                  ["Preferred foot", profile.preferredFoot],
                  ["Height", profile.height],
                  ["Weight", profile.weight],
                  ["Date of birth", profile.dateOfBirth],
                  ["Nationality", profile.nationality],
                  ["Releasing club", profile.releasingClub],
                  ["Release date", profile.releaseDate],
                  ["Nominated grassroots club", profile.nominatedGrassrootsClub],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 border-t border-slate-100 pt-4 text-sm leading-6 text-muted-foreground">{profile.bio}</p>
            </Panel>
          </TabsContent>

          <TabsContent value="attributes">
            <Panel title="Attributes" description="Self-rated and checked by your PPM.">
              <ul className="flex flex-col gap-4">
                {profileAttributes.map((attribute) => (
                  <li key={attribute.label} className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{attribute.label}</span>
                      <span className="text-muted-foreground">{attribute.value}</span>
                    </div>
                    <Progress value={attribute.value} />
                  </li>
                ))}
              </ul>
            </Panel>
          </TabsContent>

          <TabsContent value="career" className="flex flex-col gap-6">
            <Panel title="Club history" flush>
              <DataTable<ClubHistoryEntry>
                columns={[
                  { key: "club", header: "Club", cell: (row) => <PersonCell name={row.club} subtitle={row.level} size="sm" /> },
                  { key: "from", header: "From", cell: (row) => <span className="text-muted-foreground">{row.from}</span> },
                  { key: "to", header: "To", cell: (row) => <span className="text-muted-foreground">{row.to}</span> },
                ]}
                rows={profile.clubHistory}
                rowKey={(row) => row.club}
              />
            </Panel>
            <Panel title="Academy history">
              <ul className="flex flex-col gap-4">
                {profile.academyHistory.map((entry) => (
                  <li key={entry.academy} className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{entry.academy}</p>
                      <p className="text-sm text-muted-foreground">{entry.note}</p>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">
                      {entry.from} – {entry.to}
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
          </TabsContent>
        </Tabs>

        <div className="flex flex-col gap-6">
          <Panel title="Profile photo" action={<ShieldCheck className="size-4 text-success" />}>
            <div className="flex flex-col items-center gap-3 text-center">
              <Avatar className="size-24">
                <AvatarFallback className="bg-primary/10 text-2xl font-bold text-primary">JE</AvatarFallback>
              </Avatar>
              <Badge variant="success">Profile verified</Badge>
              <Button variant="outline" size="sm" onClick={() => previewToast("Changing your photo")}>
                <Camera data-icon="inline-start" aria-hidden /> Change photo
              </Button>
            </div>
          </Panel>
          <Panel title="Profile strength" description={`${done} of ${profileCompletion.length} steps complete`}>
            <Progress value={percent} />
            <p className="mt-2 text-right text-xs font-semibold text-primary">{percent}%</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              {profileCompletion.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className={item.done ? "flex size-4 items-center justify-center rounded-full bg-success text-white" : "size-4 rounded-full border border-slate-300"}>
                    {item.done ? <Check className="size-3" /> : null}
                  </span>
                  <span className={item.done ? "text-muted-foreground" : "font-medium"}>{item.label}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Edit sections">
            <ul className="flex flex-col gap-3">
              {profileSections.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <Button size="sm" variant={item.complete ? "ghost" : "outline"} onClick={() => setEditing(item.id)}>
                    {item.complete ? "Edit" : "Add"}
                  </Button>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </SplitGrid>

      <Sheet open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{section?.title ?? "Physical details"}</SheetTitle>
            <SheetDescription>{section?.description ?? "Height, weight and preferred foot."}</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-a">Primary value</Label>
              <Input id="edit-a" defaultValue={profile.height} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-b">Notes for clubs</Label>
              <Textarea id="edit-b" rows={4} defaultValue={profile.bio} />
            </div>
            <p className="text-xs text-muted-foreground">{initialsOf("Jordan Ellis")} · changes are reviewed before clubs see them.</p>
          </div>
          <SheetFooter>
            <Button
              onClick={() => {
                previewToast("Saving your profile");
                setEditing(null);
              }}
            >
              Save changes
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}

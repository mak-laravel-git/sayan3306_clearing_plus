"use client";

import Link from "next/link";
import { useState } from "react";

import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { previewThreads } from "@/lib/preview/ppm";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function PpmMessagesScreen() {
  const [monitored, setMonitored] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Placement Manager"
        title="Messages"
        description="Player, club and guardian conversations in one inbox."
        actions={<PreviewBadge />}
      />

      <Panel
        title="Monitored channel"
        description="Flag circumvention language on threads you own."
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Label htmlFor="ppm-monitored">Monitoring</Label>
            <p className="text-sm text-muted-foreground">
              When on, off-platform contact phrases are sent to{" "}
              <Link
                href="/ppm/flagged-messages"
                className="font-medium underline-offset-4 hover:underline"
              >
                Flagged Messages
              </Link>
              .
            </p>
          </div>
          <Switch
            id="ppm-monitored"
            checked={monitored}
            onCheckedChange={(value) => {
              setMonitored(value);
              previewToast(
                value
                  ? "Monitored channel on (preview)"
                  : "Monitored channel off (preview)",
              );
            }}
          />
        </div>
      </Panel>

      <Panel title="Recent conversations" flush>
        <ul className="divide-y divide-border/70 px-6">
          {previewThreads.map((thread) => (
            <li
              key={thread.id}
              className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{initials(thread.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {thread.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {thread.lastMessage}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-right">
                <Badge variant="neutral">{thread.role}</Badge>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground">
                    {thread.time}
                  </span>
                  {thread.unread ? (
                    <span className="size-2 rounded-full bg-primary" />
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

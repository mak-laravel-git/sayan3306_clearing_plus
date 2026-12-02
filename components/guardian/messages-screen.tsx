"use client";

import { Send } from "lucide-react";
import { useMemo, useState } from "react";

import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { guardianThreads } from "@/lib/preview/guardian";
import { cn } from "cn";

export function GuardianMessagesScreen() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [activeId, setActiveId] = useState(guardianThreads[0].id);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<Record<number, string[]>>({});

  const threads = useMemo(
    () => guardianThreads.filter((thread) => (tab === "all" || thread.unread) && thread.name.toLowerCase().includes(search.trim().toLowerCase())),
    [search, tab],
  );
  const active = guardianThreads.find((thread) => thread.id === activeId) ?? guardianThreads[0];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Guardian" title="PPM Conversations" description="Talk with the placement managers handling your player's claims." actions={<PreviewBadge />} />

      <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
        <Card className="gap-4">
          <div className="px-(--card-spacing)">
            <ListToolbar
              search={search}
              onSearchChange={setSearch}
              placeholder="Search conversations"
              tabs={{
                value: tab,
                onChange: setTab,
                items: [
                  { value: "all", label: "All", count: guardianThreads.length },
                  { value: "unread", label: "Unread", count: guardianThreads.filter((thread) => thread.unread).length },
                ],
              }}
            />
          </div>
          <ul className="divide-y divide-slate-100">
            {threads.map((thread) => (
              <li key={thread.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(thread.id)}
                  className={cn("flex w-full items-center justify-between gap-3 px-(--card-spacing) py-3 text-left hover:bg-muted/60", thread.id === active.id && "bg-primary/5")}
                >
                  <PersonCell name={thread.name} subtitle={thread.messages.at(-1)?.text} size="lg" />
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="text-xs text-muted-foreground">{thread.updatedAt}</span>
                    {thread.unread ? <Badge variant="soft">New</Badge> : null}
                  </div>
                </button>
              </li>
            ))}
            {threads.length === 0 ? <li className="px-(--card-spacing) py-6 text-center text-sm text-muted-foreground">No conversations found.</li> : null}
          </ul>
        </Card>

        <Card className="gap-0 p-0">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <PersonCell name={active.name} subtitle={active.role} size="lg" />
            <Badge variant="success">Verified PPM</Badge>
          </div>
          <ScrollArea className="h-96">
            <div className="flex flex-col gap-3 p-5">
              {[...active.messages.map((message) => ({ id: String(message.id), from: message.from, text: message.text, time: message.time })), ...(sent[active.id] ?? []).map((text, index) => ({ id: `s${index}`, from: "me" as const, text, time: "Now" }))].map((message) => (
                <div key={message.id} className={cn("flex flex-col gap-1", message.from === "me" ? "items-end" : "items-start")}>
                  <p className={cn("max-w-md rounded-2xl px-4 py-2.5 text-sm leading-6", message.from === "me" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted")}>{message.text}</p>
                  <span className="text-[11px] text-muted-foreground">{message.time}</span>
                </div>
              ))}
            </div>
          </ScrollArea>
          <form
            className="border-t border-slate-100 p-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!draft.trim()) return;
              setSent((current) => ({ ...current, [active.id]: [...(current[active.id] ?? []), draft.trim()] }));
              setDraft("");
              previewToast("Sending messages");
            }}
          >
            <InputGroup>
              <InputGroupInput value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a message" aria-label="Message" />
              <InputGroupAddon align="inline-end">
                <Button type="submit" size="sm" disabled={!draft.trim()}>
                  <Send data-icon="inline-start" aria-hidden /> Send
                </Button>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { Paperclip, Send } from "lucide-react";
import { useMemo, useState } from "react";

import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ppmThreads, type ThreadMessage } from "@/lib/preview/player";
import { cn } from "cn";

export function MessagesScreen() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [activeId, setActiveId] = useState(ppmThreads[0].id);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<Record<string, ThreadMessage[]>>({});

  const threads = useMemo(
    () =>
      ppmThreads.filter(
        (thread) => (tab === "all" || thread.unread) && `${thread.ppmName} ${thread.preview}`.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search, tab],
  );
  const active = ppmThreads.find((thread) => thread.id === activeId) ?? ppmThreads[0];
  const messages = [...active.messages, ...(sent[active.id] ?? [])];

  function send() {
    if (!draft.trim()) return;
    setSent((current) => ({ ...current, [active.id]: [...(current[active.id] ?? []), { id: `s${(current[active.id] ?? []).length}`, from: "me", text: draft.trim(), time: "Now" }] }));
    setDraft("");
    previewToast("Sending messages");
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="PPM Messages"
        description="Secure messages with your placement manager. Clubs never contact you directly."
        actions={<PreviewBadge />}
      />

      <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
        <Card className="gap-4">
          <div className="px-(--card-spacing)">
            <ListToolbar
              search={search}
              onSearchChange={setSearch}
              placeholder="Search messages"
              tabs={{
                value: tab,
                onChange: setTab,
                items: [
                  { value: "all", label: "All", count: ppmThreads.length },
                  { value: "unread", label: "Unread", count: ppmThreads.filter((thread) => thread.unread).length },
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
                  className={cn("flex w-full items-start gap-3 px-(--card-spacing) py-3 text-left transition-colors hover:bg-muted/60", thread.id === active.id && "bg-primary/5")}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <PersonCell name={thread.ppmName} subtitle={thread.preview} size="lg" />
                      <span className="shrink-0 text-xs text-muted-foreground">{thread.timestamp}</span>
                    </div>
                    {thread.unread ? <Badge variant="soft" className="mt-1">New</Badge> : null}
                  </div>
                </button>
              </li>
            ))}
            {threads.length === 0 ? <li className="px-(--card-spacing) py-6 text-center text-sm text-muted-foreground">No conversations found.</li> : null}
          </ul>
        </Card>

        <Card className="gap-0 p-0">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <PersonCell name={active.ppmName} subtitle={active.role} size="lg" />
            <Badge variant="success">Verified PPM</Badge>
          </div>
          <ScrollArea className="h-96">
            <div className="flex flex-col gap-3 p-5">
              {messages.map((message) => (
                <div key={message.id} className={cn("flex flex-col gap-1", message.from === "me" ? "items-end" : "items-start")}>
                  <p
                    className={cn(
                      "max-w-md rounded-2xl px-4 py-2.5 text-sm leading-6",
                      message.from === "me" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted text-foreground",
                    )}
                  >
                    {message.text}
                  </p>
                  <span className="text-[11px] text-muted-foreground">{message.time}</span>
                </div>
              ))}
            </div>
          </ScrollArea>
          <form
            className="border-t border-slate-100 p-4"
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <InputGroup>
              <InputGroupAddon>
                <InputGroupButton type="button" size="icon-xs" aria-label="Attach a file" onClick={() => previewToast("Attachments")}>
                  <Paperclip aria-hidden />
                </InputGroupButton>
              </InputGroupAddon>
              <InputGroupInput value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a message to your PPM" aria-label="Message" />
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

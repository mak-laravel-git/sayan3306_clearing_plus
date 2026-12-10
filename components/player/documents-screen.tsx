"use client";

import { CheckCircle2, Clock, ExternalLink, FileImage, FileText, FileUp, Lock, RefreshCw, ShieldCheck, Trash2, TriangleAlert, Upload, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type DragEvent } from "react";
import { toast } from "sonner";

import { deleteDocumentAction, uploadDocumentAction } from "@/app/(player)/player/documents/actions";
import { formatBytes, formatDate } from "@/components/portal-ui/format";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { DocumentList, DocumentRow } from "@/lib/account/api";
import { cn } from "cn";

type Kind = DocumentRow["type"];

/** Photo ID is the only required document. */
const KINDS: { type: "id"; title: string; help: string }[] = [
  { type: "id", title: "Photo ID", help: "A passport, driving licence or national ID card. All four corners and the photo must be clear." },
];

const OPTIONAL: { type: "release_evidence" | "academy_history"; title: string; description: (max: number) => string; add: string; empty: string }[] = [
  {
    type: "release_evidence",
    title: "Release evidence (optional)",
    description: (max) => `Anything that shows you were released: an email, a letter, a screenshot of a message. Up to ${max} files. If you have nothing in writing, that is fine: our team will check the release with the club.`,
    add: "Add release evidence",
    empty: "Nothing added. You can still send your registration without it.",
  },
  {
    type: "academy_history",
    title: "Academy history (optional)",
    description: (max) => `Anything that backs up where you played: a letter from an academy, a registration card, a season report. Up to ${max} files. It helps our team confirm your history faster.`,
    add: "Add an academy document",
    empty: "Nothing added yet. You can still send your registration without it.",
  },
];

const TYPE_LABEL: Record<Kind, string> = { id: "Photo ID", release_evidence: "Release evidence", academy_history: "Academy history" };
const STATUS_LABEL: Record<DocumentRow["status"], string> = { clean: "Ready", pending_scan: "Being checked", rejected: "Rejected" };
const STATUS_VARIANT = { clean: "success", pending_scan: "warning", rejected: "destructive" } as const;
const ACCEPT = ".pdf,.jpg,.jpeg,.png,.heic,.heif";
const ALLOWED_EXTENSIONS = ["pdf", "jpg", "jpeg", "png", "heic", "heif"];

const megabytes = (kb: number) => `${Math.round(kb / 1024)} MB`;
const isImage = (mime: string) => mime.startsWith("image/");
/** Browsers other than Safari cannot draw HEIC, so it is stored but not previewed. */
const canPreview = (mime: string) => mime === "application/pdf" || mime === "image/jpeg" || mime === "image/png";
const fileUrl = (id: number, inline = false) => `/api/documents/${id}/file${inline ? "?inline=1" : ""}`;

type UploadTarget = { type: Kind; replaces: DocumentRow | null };

export function DocumentsScreen({ list }: { list: DocumentList }) {
  const router = useRouter();
  const { documents, locked, lock_reason: lockReason, max_kilobytes: maxKb, max_academy_files: maxAcademy, max_release_evidence_files: maxEvidence, retention_days: retentionDays } = list;
  const maxFor = { release_evidence: maxEvidence, academy_history: maxAcademy };
  const [upload, setUpload] = useState<UploadTarget | null>(null);
  const [detailId, setDetailId] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<DocumentRow | null>(null);
  const [deleting, startDelete] = useTransition();

  const detail = documents.find((document) => document.id === detailId) ?? null;
  const byKind = (type: Kind) => documents.find((document) => document.type === type) ?? null;
  const ready = KINDS.filter((kind) => byKind(kind.type)?.status === "clean").length;

  function remove(row: DocumentRow) {
    startDelete(async () => {
      const result = await deleteDocumentAction(row.id);
      if (result.ok) {
        toast.success(result.message);
        setConfirmDelete(null);
        setDetailId(null);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Private documents"
        description={`Your photo ID is the only document you have to add. Release evidence and academy history are optional. Only you, your guardian, your placement manager and the Clearing+ team can see them, never clubs. They are deleted automatically ${retentionDays} days after our decision on your registration.`}
        actions={<Badge variant={ready === KINDS.length ? "success" : "warning"}>{ready} of {KINDS.length} required</Badge>}
      />

      {locked && lockReason ? (
        <div role="status" className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700">
          <Lock className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p className="text-sm">{lockReason}</p>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        {KINDS.map((kind) => (
          <PaperCard
            key={kind.type}
            kind={kind}
            document={byKind(kind.type)}
            locked={locked}
            onUpload={() => setUpload({ type: kind.type, replaces: null })}
            onReplace={(row) => setUpload({ type: kind.type, replaces: row })}
            onOpen={(row) => setDetailId(row.id)}
          />
        ))}
      </div>

      {OPTIONAL.map((section) => {
        const files = documents.filter((document) => document.type === section.type);
        const max = maxFor[section.type];

        return (
      <Panel key={section.type} title={section.title} description={section.description(max)}>
        <div className="flex flex-col gap-3">
          {files.map((document) => (
            <button
              key={document.id}
              type="button"
              onClick={() => setDetailId(document.id)}
              className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3 text-left transition hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-primary">
                {isImage(document.mime) ? <FileImage className="size-5" aria-hidden /> : <FileText className="size-5" aria-hidden />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{document.name}</span>
                <span className="block text-xs text-muted-foreground">
                  {formatBytes(document.size)} · uploaded {formatDate(document.uploaded_at)}
                </span>
              </span>
              <Badge variant={STATUS_VARIANT[document.status]}>{STATUS_LABEL[document.status]}</Badge>
            </button>
          ))}
          {files.length === 0 ? <p className="text-sm text-muted-foreground">{section.empty}</p> : null}
          {!locked && files.length < max ? (
            <div>
              <Button type="button" variant="outline" onClick={() => setUpload({ type: section.type, replaces: null })}>
                <Upload data-icon="inline-start" aria-hidden />
                {section.add}
              </Button>
            </div>
          ) : null}
        </div>
      </Panel>
        );
      })}

      <Panel title="Who can see your documents" description="Clubs never get access.">
        <ul className="grid gap-x-10 gap-y-3 text-sm sm:grid-cols-2">
          {[
            ["You", "Always, and you can delete them until your registration is under review"],
            ["Your guardian", "If you are under 18"],
            ["Your placement manager", "To verify your identity"],
            ["Clearing+ team", "Safeguarding and registration checks only"],
          ].map(([who, why]) => (
            <li key={who} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 sm:[&:nth-last-child(2)]:border-0 sm:[&:nth-last-child(2)]:pb-0">
              <span className="font-medium">{who}</span>
              <span className="text-right text-muted-foreground">{why}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <UploadDialog target={upload} maxKb={maxKb} onClose={() => setUpload(null)} />

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetailId(null)}>
        <SheetContent className="data-[side=right]:inset-y-3 data-[side=right]:right-3 data-[side=right]:h-auto data-[side=right]:w-[calc(100%-1.5rem)] data-[side=right]:rounded-2xl data-[side=right]:border data-[side=right]:sm:max-w-md">
          {detail ? (
            <DocumentDetail
              document={detail}
              locked={locked}
              lockReason={lockReason}
              onReplace={() => setUpload({ type: detail.type, replaces: detail })}
              onDelete={() => setConfirmDelete(detail)}
            />
          ) : null}
        </SheetContent>
      </Sheet>

      <Dialog open={confirmDelete !== null} onOpenChange={(open) => !open && setConfirmDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this document?</DialogTitle>
            <DialogDescription>
              {confirmDelete?.name} is removed for good.{confirmDelete && confirmDelete.type === "id" ? " Your registration cannot be sent until you upload your photo ID again." : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setConfirmDelete(null)}>
              Keep it
            </Button>
            <Button type="button" variant="destructive" disabled={deleting} onClick={() => confirmDelete && remove(confirmDelete)}>
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PaperCard({
  kind,
  document,
  locked,
  onUpload,
  onReplace,
  onOpen,
}: {
  kind: (typeof KINDS)[number];
  document: DocumentRow | null;
  locked: boolean;
  onUpload: () => void;
  onReplace: (row: DocumentRow) => void;
  onOpen: (row: DocumentRow) => void;
}) {
  const state = document?.status;
  const Icon = state === "clean" ? CheckCircle2 : state === "pending_scan" ? Clock : state === "rejected" ? TriangleAlert : FileUp;

  return (
    <section
      className={cn(
        "flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-xs",
        state === "clean" && "border-emerald-200",
        state === "rejected" && "border-red-200",
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl",
            state === "clean" ? "bg-emerald-50 text-emerald-600" : state === "rejected" ? "bg-red-50 text-red-600" : state === "pending_scan" ? "bg-amber-50 text-amber-600" : "bg-primary/10 text-primary",
          )}
        >
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-base font-semibold">{kind.title}</h2>
            {document ? <Badge variant={STATUS_VARIANT[document.status]}>{STATUS_LABEL[document.status]}</Badge> : <Badge variant="neutral">Required</Badge>}
          </div>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{kind.help}</p>
        </div>
      </div>

      {document ? (
        <button
          type="button"
          onClick={() => onOpen(document)}
          className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3 text-left transition hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-primary">
            {isImage(document.mime) ? <FileImage className="size-5" aria-hidden /> : <FileText className="size-5" aria-hidden />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{document.name}</span>
            <span className="block text-xs text-muted-foreground">
              {formatBytes(document.size)} · uploaded {formatDate(document.uploaded_at)}
            </span>
          </span>
          <span className="text-xs font-semibold text-primary">View</span>
        </button>
      ) : null}

      {state === "pending_scan" ? <p className="text-sm text-muted-foreground">We are scanning this file for safety. It usually takes under a day, and you can leave this page.</p> : null}
      {state === "rejected" ? <p className="text-sm text-red-700">We could not accept this file. Upload a clearer copy.</p> : null}

      <div className="mt-auto flex flex-wrap gap-2">
        {document ? (
          <>
            {locked ? null : (
              <Button type="button" variant="outline" onClick={() => onReplace(document)}>
                <RefreshCw data-icon="inline-start" aria-hidden />
                Replace
              </Button>
            )}
          </>
        ) : (
          <Button type="button" disabled={locked} onClick={onUpload}>
            <Upload data-icon="inline-start" aria-hidden />
            Upload {kind.title.toLowerCase()}
          </Button>
        )}
        {locked && document ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="size-3.5" aria-hidden />
            Final
          </span>
        ) : null}
      </div>
    </section>
  );
}

function UploadDialog({ target, maxKb, onClose }: { target: UploadTarget | null; maxKb: number; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [pending, startTransition] = useTransition();

  function reset() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setError(null);
    setDragging(false);
  }

  function close() {
    reset();
    onClose();
  }

  function choose(next: File | null | undefined) {
    if (!next) return;
    if (!ALLOWED_EXTENSIONS.includes(next.name.split(".").pop()?.toLowerCase() ?? "")) return setError("Choose a PDF, JPG, PNG or HEIC file.");
    if (next.size > maxKb * 1024) return setError(`The file is too big. The limit is ${megabytes(maxKb)}.`);

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setError(null);
    setFile(next);
    setPreviewUrl(canPreview(next.type) && isImage(next.type) ? URL.createObjectURL(next) : null);
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    choose(event.dataTransfer.files[0]);
  }

  function submit() {
    if (!file || !target) return;
    const body = new FormData();
    body.set("type", target.type);
    body.set("file", file);
    if (target.replaces) body.set("replaces", String(target.replaces.id));

    startTransition(async () => {
      const result = await uploadDocumentAction(null, body);
      if (result.ok) {
        toast.success(result.message);
        close();
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  const title = target ? `${target.replaces ? "Replace" : "Upload"} your ${TYPE_LABEL[target.type].toLowerCase()}` : "";

  return (
    <Dialog open={target !== null} onOpenChange={(open) => !open && close()}>
      <DialogContent className="sm:max-w-lg [&>*]:min-w-0">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>PDF, JPG, PNG or HEIC, up to {megabytes(maxKb)}. Every file is scanned before anyone can open it.</DialogDescription>
        </DialogHeader>

        {file ? (
          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-muted/40 p-3">
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- a local preview of the chosen file
              <img src={previewUrl} alt="" className="size-16 shrink-0 rounded-lg object-cover" />
            ) : (
              <span className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-background text-primary">
                <FileText className="size-7" aria-hidden />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold" title={file.name}>{file.name}</p>
              <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
            </div>
            <Button type="button" variant="ghost" size="icon-sm" aria-label="Remove the chosen file" onClick={reset}>
              <X aria-hidden />
            </Button>
          </div>
        ) : (
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition",
              dragging ? "border-primary bg-primary/5" : "border-border bg-muted/30",
            )}
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <FileUp className="size-5" aria-hidden />
            </span>
            <p className="text-sm font-medium">Drag a file here</p>
            <p className="text-xs text-muted-foreground">or</p>
            <Button type="button" variant="outline" onClick={() => inputRef.current?.click()}>
              Choose a file
            </Button>
          </div>
        )}

        <input ref={inputRef} type="file" accept={ACCEPT} className="sr-only" tabIndex={-1} onChange={(event) => choose(event.target.files?.[0])} />

        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}

        {target?.replaces ? <p className="min-w-0 text-xs break-words text-muted-foreground [overflow-wrap:anywhere]">The file you have now ({target.replaces.name}) is removed once the new one is saved.</p> : null}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={close}>
            Cancel
          </Button>
          <Button type="button" disabled={!file || pending} onClick={submit}>
            {pending ? "Uploading…" : target?.replaces ? "Replace" : "Upload"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DocumentDetail({
  document,
  locked,
  lockReason,
  onReplace,
  onDelete,
}: {
  document: DocumentRow;
  locked: boolean;
  lockReason: string | null;
  onReplace: () => void;
  onDelete: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const showPreview = document.status === "clean" && canPreview(document.mime) && !failed;

  return (
    <>
      <SheetHeader>
        <SheetTitle className="pr-8 break-all">{document.name}</SheetTitle>
        <SheetDescription>{TYPE_LABEL[document.type]}</SheetDescription>
      </SheetHeader>

      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4">
        <div className="overflow-hidden rounded-xl border border-border bg-muted/40">
          {showPreview ? (
            isImage(document.mime) ? (
              // eslint-disable-next-line @next/next/no-img-element -- a private paper served through the signed route
              <img src={fileUrl(document.id, true)} alt={`Preview of ${document.name}`} className="max-h-72 w-full bg-white object-contain" onError={() => setFailed(true)} />
            ) : (
              <iframe src={`${fileUrl(document.id, true)}#toolbar=0&navpanes=0`} title={`Preview of ${document.name}`} className="h-72 w-full bg-white" />
            )
          ) : (
            <div className="flex h-40 flex-col items-center justify-center gap-2 px-6 text-center text-sm text-muted-foreground">
              {document.status === "pending_scan" ? <Clock className="size-6" aria-hidden /> : <TriangleAlert className="size-6" aria-hidden />}
              <p>
                {document.status === "pending_scan"
                  ? "A preview appears once the safety check is done."
                  : document.status === "rejected"
                    ? "This file was not accepted, so it cannot be shown."
                    : !canPreview(document.mime)
                      ? "This format cannot be previewed in the browser. It is stored safely and our team can open it."
                      : "The preview could not be loaded. Open the file in a new tab instead."}
              </p>
            </div>
          )}
        </div>

        <dl className="flex flex-col gap-3 text-sm">
          {(
            [
              ["Status", <Badge key="s" variant={STATUS_VARIANT[document.status]}>{STATUS_LABEL[document.status]}</Badge>],
              ["Size", formatBytes(document.size)],
              ["Uploaded", formatDate(document.uploaded_at)],
              ["Deleted automatically on", formatDate(document.keep_until)],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        {locked ? (
          <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-700">
            <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            {lockReason}
          </div>
        ) : (
          <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-700">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            You can replace or delete this until your registration is sent for review.
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t px-4 py-4">
        {document.status === "clean" ? (
          <Button asChild variant="outline">
            <a href={fileUrl(document.id, canPreview(document.mime))} target="_blank" rel="noreferrer">
              <ExternalLink data-icon="inline-start" aria-hidden />
              Open in new tab
            </a>
          </Button>
        ) : null}
        {locked ? null : (
          <>
            <Button type="button" variant="outline" onClick={onReplace}>
              <RefreshCw data-icon="inline-start" aria-hidden />
              Replace
            </Button>
            <Button type="button" variant="destructive" onClick={onDelete}>
              <Trash2 data-icon="inline-start" aria-hidden />
              Delete
            </Button>
          </>
        )}
      </div>
    </>
  );
}

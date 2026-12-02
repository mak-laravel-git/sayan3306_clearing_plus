"use client";

import { Eye, FileImage, FileText, FolderLock, MoreHorizontal, Trash2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import { deleteDocumentAction, uploadDocumentAction } from "@/app/(player)/player/documents/actions";
import type { ActionResult } from "@/lib/actions/result";
import { formatBytes, formatDate } from "@/components/portal-ui/format";
import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { SampleBadge } from "@/components/portal-ui/sample-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { DocumentRow } from "@/lib/account/api";
import { sampleDocuments } from "@/lib/preview/player";

const TYPE_LABEL: Record<DocumentRow["type"], string> = { id: "Photo ID", release_letter: "Release letter" };
const STATUS_LABEL: Record<DocumentRow["status"], string> = {
  clean: "Ready",
  pending_scan: "Being checked",
  rejected: "Rejected",
};
const STATUS_VARIANT = { clean: "success", pending_scan: "warning", rejected: "destructive" } as const;

export function DocumentsScreen({ documents }: { documents: DocumentRow[] }) {
  const router = useRouter();
    const [pending, startTransition] = useTransition();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [state, formAction, uploading] = useActionState(async (previous: ActionResult | null, formData: FormData) => {
    const result = await uploadDocumentAction(previous, formData);
    if (result.ok) setUploadOpen(false);
    return result;
  }, null);
  const [detail, setDetail] = useState<DocumentRow | null>(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");

  const sample = documents.length === 0;
  const rows = sample ? sampleDocuments : documents;

  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      toast.success(state.message);
      router.refresh();
    } else {
      toast.error(state.message);
    }
  }, [state, router]);

  const filtered = useMemo(
    () =>
      rows.filter(
        (row) =>
          (status === "all" || row.status === status) &&
          (type === "all" || row.type === type) &&
          row.name.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [rows, search, type, status],
  );
  const pager = usePager(filtered, 5);
  const count = (value: DocumentRow["status"]) => rows.filter((row) => row.status === value).length;

  function remove(row: DocumentRow) {
    if (sample) return previewToast("Deleting a document");
    startTransition(async () => {
      const result = await deleteDocumentAction(row.id);
      if (result.ok) {
        toast.success(result.message);
        setDetail(null);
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
        description="Your photo ID and release letter. They are seen only by you, your guardian, your placement manager and the platform team, never by clubs. Papers are deleted automatically after 90 days."
        actions={
          <>
            {sample ? <SampleBadge /> : null}
            <Button onClick={() => setUploadOpen(true)}>
              <Upload data-icon="inline-start" aria-hidden />
              Upload document
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard label="Documents stored" value={rows.length} icon={FolderLock} note="Private to you and your PPM" tone="muted" />
        <StatCard label="Ready" value={count("clean")} icon={FileText} note="Passed the safety scan" tone="success" />
        <StatCard label="Being checked" value={count("pending_scan")} icon={FileImage} note="Usually under a day" tone="muted" />
        <StatCard label="Rejected" value={count("rejected")} icon={Trash2} note="Upload a clearer copy" tone="primary" />
      </StatGrid>

      <SplitGrid>
        <Panel title="Your documents" description="Search, filter and open anything you have uploaded." flush>
          <div className="flex flex-col gap-4">
            <div className="px-5">
              <ListToolbar
                search={search}
                onSearchChange={(value) => {
                  setSearch(value);
                  pager.reset();
                }}
                placeholder="Search by file name"
                tabs={{
                  value: status,
                  onChange: (value) => {
                    setStatus(value);
                    pager.reset();
                  },
                  items: [
                    { value: "all", label: "All", count: rows.length },
                    { value: "clean", label: "Ready", count: count("clean") },
                    { value: "pending_scan", label: "Being checked", count: count("pending_scan") },
                    { value: "rejected", label: "Rejected", count: count("rejected") },
                  ],
                }}
                filters={[
                  {
                    id: "type",
                    label: "Kind",
                    value: type,
                    onChange: (value) => {
                      setType(value);
                      pager.reset();
                    },
                    options: [
                      { value: "all", label: "All kinds" },
                      { value: "id", label: "Photo ID" },
                      { value: "release_letter", label: "Release letter" },
                    ],
                  },
                ]}
              />
            </div>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-5 text-xs tracking-wide text-muted-foreground uppercase">Document</TableHead>
                  <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Status</TableHead>
                  <TableHead className="hidden md:table-cell text-xs tracking-wide text-muted-foreground uppercase">Uploaded</TableHead>
                  <TableHead className="hidden md:table-cell text-xs tracking-wide text-muted-foreground uppercase">Kept until</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {pager.slice.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="px-5 py-8 text-center text-sm text-muted-foreground">
                      No documents match these filters.
                    </TableCell>
                  </TableRow>
                ) : null}
                {pager.slice.map((row) => (
                  <TableRow key={row.id} className="cursor-pointer" onClick={() => setDetail(row)}>
                    <TableCell className="px-5">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          {row.name.match(/\.(jpe?g|png)$/i) ? <FileImage className="size-4" /> : <FileText className="size-4" />}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{row.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {TYPE_LABEL[row.type]} · {formatBytes(row.size)}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[row.status]}>{STATUS_LABEL[row.status]}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{formatDate(row.uploaded_at)}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{formatDate(row.keep_until)}</TableCell>
                    <TableCell onClick={(event) => event.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.name}`}>
                            <MoreHorizontal aria-hidden />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onSelect={() => setDetail(row)}>
                            <Eye aria-hidden /> View details
                          </DropdownMenuItem>
                          {row.status === "clean" && !sample ? (
                            <DropdownMenuItem asChild>
                              <a href={`/api/documents/${row.id}/file`} target="_blank" rel="noreferrer">
                                <FileText aria-hidden /> Open file
                              </a>
                            </DropdownMenuItem>
                          ) : null}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive" disabled={pending} onSelect={() => remove(row)}>
                            <Trash2 aria-hidden /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <TablePager pager={pager} noun="documents" />
          </div>
        </Panel>

        <Panel title="Who can see your papers" description="Clubs never get access.">
          <ul className="flex flex-col gap-3 text-sm">
            {[
              ["You", "Always, and you can delete at any time"],
              ["Your guardian", "If you are under 18"],
              ["Your placement manager", "To verify your identity"],
              ["Clearing+ team", "Safeguarding checks only"],
            ].map(([who, why]) => (
              <li key={who} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                <span className="font-medium">{who}</span>
                <span className="text-right text-muted-foreground">{why}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload a document</DialogTitle>
            <DialogDescription>PDF, JPG or PNG, up to 5 MB. Every file is scanned before anyone can open it.</DialogDescription>
          </DialogHeader>
          <form action={formAction} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="document-type">Kind</Label>
              <Select name="type" defaultValue="id">
                <SelectTrigger id="document-type" className="w-full">
                  <SelectValue placeholder="Kind" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="id">Photo ID</SelectItem>
                  <SelectItem value="release_letter">Release letter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="document-file">File</Label>
              <Input id="document-file" name="file" type="file" required accept=".pdf,.jpg,.jpeg,.png" className="h-9 pt-1.5" />
            </div>
            <Button type="submit" disabled={uploading}>
              {uploading ? "Uploading…" : "Upload"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent>
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{detail.name}</SheetTitle>
                <SheetDescription>{TYPE_LABEL[detail.type]}</SheetDescription>
              </SheetHeader>
              <dl className="flex flex-col gap-4 px-4 text-sm">
                {[
                  ["Status", <Badge key="s" variant={STATUS_VARIANT[detail.status]}>{STATUS_LABEL[detail.status]}</Badge>],
                  ["Size", formatBytes(detail.size)],
                  ["Uploaded", formatDate(detail.uploaded_at)],
                  ["Deleted automatically on", formatDate(detail.keep_until)],
                ].map(([label, value]) => (
                  <div key={String(label)} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex gap-2 px-4">
                {detail.status === "clean" && !sample ? (
                  <Button asChild variant="outline">
                    <a href={`/api/documents/${detail.id}/file`} target="_blank" rel="noreferrer">
                      Open file
                    </a>
                  </Button>
                ) : null}
                <Button variant="destructive" disabled={pending} onClick={() => remove(detail)}>
                  Delete
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}

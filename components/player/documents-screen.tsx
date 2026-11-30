"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useTransition } from "react";
import { toast } from "sonner";

import { deleteDocumentAction, uploadDocumentAction } from "@/app/(player)/player/documents/actions";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { DocumentRow } from "@/lib/account/api";

const TYPE_LABEL: Record<DocumentRow["type"], string> = { id: "Photo ID", release_letter: "Release letter" };
const STATUS_LABEL: Record<DocumentRow["status"], string> = {
  clean: "Ready",
  pending_scan: "Being checked",
  rejected: "Rejected",
};

export function DocumentsScreen({ documents }: { documents: DocumentRow[] }) {
  const router = useRouter();
  const [state, formAction, uploading] = useActionState(uploadDocumentAction, null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      toast.success(state.message);
      router.refresh();
    } else {
      toast.error(state.message);
    }
  }, [state, router]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Private documents"
        description="Your photo ID and release letter. They are seen only by you, your guardian, your placement manager and the platform team, never by clubs. Papers are deleted automatically after 90 days."
      />

      <Panel title="Upload a document">
        <form action={formAction} className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="document-type">Kind</Label>
            <Select name="type" defaultValue="id">
              <SelectTrigger id="document-type" className="w-full sm:w-48">
                <SelectValue placeholder="Kind" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="id">Photo ID</SelectItem>
                <SelectItem value="release_letter">Release letter</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-1 flex-col gap-1.5">
            <Label htmlFor="document-file">File (PDF, JPG or PNG, up to 5 MB)</Label>
            <Input id="document-file" name="file" type="file" required accept=".pdf,.jpg,.jpeg,.png" className="h-9 pt-1.5" />
          </div>
          <Button type="submit" disabled={uploading}>
            {uploading ? "Uploading…" : "Upload"}
          </Button>
        </form>
      </Panel>

      <Panel title="Your documents" flush>
        <ul className="divide-y divide-slate-100">
          {documents.length === 0 ? <li className="px-6 py-4 text-sm text-muted-foreground">Nothing uploaded yet.</li> : null}
          {documents.map((document) => (
            <li key={document.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-sm">
              <div>
                <p className="font-medium text-foreground">
                  {TYPE_LABEL[document.type]} <span className="font-normal text-muted-foreground">· {document.name}</span>
                </p>
                <p className="mt-1 flex items-center gap-2 text-muted-foreground">
                  <Badge variant={document.status === "clean" ? "success" : document.status === "rejected" ? "neutral" : "warning"}>
                    {STATUS_LABEL[document.status]}
                  </Badge>
                  <span>kept until {new Date(document.keep_until).toLocaleDateString()}</span>
                </p>
              </div>
              <div className="flex gap-2">
                {document.status === "clean" ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={`/api/documents/${document.id}/file`} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  </Button>
                ) : null}
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={pending}
                  onClick={() =>
                    startTransition(async () => {
                      const result = await deleteDocumentAction(document.id);
                      if (result.ok) {
                        toast.success(result.message);
                        router.refresh();
                      } else {
                        toast.error(result.message);
                      }
                    })
                  }
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

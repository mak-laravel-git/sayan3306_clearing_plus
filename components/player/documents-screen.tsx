"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useTransition } from "react";
import { toast } from "sonner";

import { deleteDocumentAction, uploadDocumentAction } from "@/app/(player)/player/documents/actions";
import { PageShell } from "@/components/portal/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
    <PageShell
      title="Private documents"
      intro="Your photo ID and release letter. They are seen only by you, your guardian, your placement manager and the platform team, never by clubs. Papers are deleted automatically after 90 days."
    >
      <form action={formAction} className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-1 text-sm">
          Kind
          <select name="type" className="h-9 rounded-md border bg-background px-2" defaultValue="id">
            <option value="id">Photo ID</option>
            <option value="release_letter">Release letter</option>
          </select>
        </label>
        <label className="flex flex-1 flex-col gap-1 text-sm">
          File (PDF, JPG or PNG, up to 5 MB)
          <input name="file" type="file" required accept=".pdf,.jpg,.jpeg,.png" className="text-sm" />
        </label>
        <Button type="submit" disabled={uploading}>
          {uploading ? "Uploading…" : "Upload"}
        </Button>
      </form>

      <ul className="divide-y rounded-lg border">
        {documents.length === 0 ? <li className="p-4 text-sm text-muted-foreground">Nothing uploaded yet.</li> : null}
        {documents.map((document) => (
          <li key={document.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <div>
              <p className="font-medium">
                {TYPE_LABEL[document.type]} <span className="font-normal text-muted-foreground">· {document.name}</span>
              </p>
              <p className="text-muted-foreground">
                <Badge variant={document.status === "clean" ? "default" : "secondary"}>{STATUS_LABEL[document.status]}</Badge> · kept until{" "}
                {new Date(document.keep_until).toLocaleDateString()}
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
    </PageShell>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useTransition } from "react";
import { toast } from "sonner";

import {
  cancelRequestAction,
  reportConcernAction,
  requestDeletionAction,
  requestExportAction,
} from "@/app/(account)/account/privacy/actions";
import { PageShell } from "@/components/portal/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { DataRequestRow } from "@/lib/account/api";

function useToastOnResult(state: { ok: boolean; message: string } | null, refresh?: () => void) {
  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      toast.success(state.message);
      refresh?.();
    } else {
      toast.error(state.message);
    }
  }, [state, refresh]);
}

export function PrivacyScreen({ requests, passwordConfirmed = false }: { requests: DataRequestRow[]; passwordConfirmed?: boolean }) {
  const router = useRouter();
  const [exportState, exportAction, exporting] = useActionState(requestExportAction, null);
  const [deleteState, deleteAction, deleting] = useActionState(requestDeletionAction, null);
  const [reportState, reportAction, reporting] = useActionState(reportConcernAction, null);
  const [pending, startTransition] = useTransition();

  useToastOnResult(exportState, router.refresh);
  useToastOnResult(deleteState);
  useToastOnResult(reportState);

  return (
    <PageShell title="Privacy and data" intro="Ask for a copy of your data, ask for your account to be erased, or tell us about a safety concern.">
      <section className="space-y-3 rounded-lg border p-4">
        <h2 className="font-medium">Your requests</h2>
        <ul className="divide-y text-sm">
          {requests.length === 0 ? <li className="py-2 text-muted-foreground">No requests.</li> : null}
          {requests.map((request) => (
            <li key={request.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span>
                {request.type === "export" ? "Copy of my data" : "Erase my account"} · {request.status}
                {request.erased_on ? ` · erased on ${new Date(request.erased_on).toLocaleDateString()}` : ""}
              </span>
              <span className="flex gap-2">
                {request.export_ready ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={`/api/profile/data-requests/${request.id}/export`}>Download</a>
                  </Button>
                ) : null}
                {request.status === "pending" ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        const result = await cancelRequestAction(request.id);
                        if (result.ok) {
                          toast.success(result.message);
                          router.refresh();
                        } else {
                          toast.error(result.message);
                        }
                      })
                    }
                  >
                    Cancel
                  </Button>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <form action={exportAction} className="flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1">
          <h2 className="font-medium">Get a copy of my data</h2>
          {passwordConfirmed ? (
            <p className="text-sm text-muted-foreground">You confirmed your password a few minutes ago, so it is not needed again.</p>
          ) : (
            <Input name="current_password" type="password" required autoComplete="current-password" placeholder="Your password" />
          )}
        </div>
        <Button type="submit" disabled={exporting}>
          Request a copy
        </Button>
      </form>

      <form action={deleteAction} className="flex flex-col gap-2 rounded-lg border border-destructive/40 p-4 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1">
          <h2 className="font-medium">Erase my account</h2>
          <p className="text-sm text-muted-foreground">You are signed out everywhere. Your account is erased after 7 days; sign in before then to take it back.</p>
          <Input name="current_password" type="password" required autoComplete="current-password" placeholder="Your password" />
        </div>
        <Button type="submit" variant="destructive" disabled={deleting}>
          Erase my account
        </Button>
      </form>

      <form action={reportAction} className="space-y-2 rounded-lg border p-4">
        <h2 className="font-medium">Report a safety concern</h2>
        <textarea
          name="summary"
          required
          minLength={10}
          maxLength={4000}
          rows={4}
          className="w-full rounded-md border bg-background p-2 text-sm"
          placeholder="What happened? Include names and dates if you can."
        />
        <Button type="submit" disabled={reporting}>
          Send to the safeguarding team
        </Button>
      </form>
    </PageShell>
  );
}

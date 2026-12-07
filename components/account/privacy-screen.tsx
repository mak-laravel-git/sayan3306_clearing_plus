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
import {
  AccountPageHeader,
  AccountSection,
} from "@/components/admin/account/account-chrome";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { TriangleAlert } from "lucide-react";
import type { DataRequestRow } from "@/lib/account/api";
import {
  ACCOUNT_ERASURE_ENABLED,
  ACCOUNT_ERASURE_PAUSED_MESSAGE,
} from "@/lib/account/erasure";

function useToastOnResult(
  state: { ok: boolean; message: string } | null,
  refresh?: () => void,
) {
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

export function PrivacyScreen({
  requests,
  passwordConfirmed = false,
}: {
  requests: DataRequestRow[];
  passwordConfirmed?: boolean;
}) {
  const router = useRouter();
  const [exportState, exportAction, exporting] = useActionState(
    requestExportAction,
    null,
  );
  const [deleteState, deleteAction, deleting] = useActionState(
    requestDeletionAction,
    null,
  );
  const [reportState, reportAction, reporting] = useActionState(
    reportConcernAction,
    null,
  );
  const [pending, startTransition] = useTransition();

  useToastOnResult(exportState, router.refresh);
  useToastOnResult(deleteState);
  useToastOnResult(reportState);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <AccountPageHeader
        active="privacy"
        title="Privacy and data"
        description="Ask for a copy of your data, ask for your account to be erased, or tell us about a safety concern."
      />

      <AccountSection
        title="Your requests"
        description="Copies of your data and erasure requests, newest first."
      >
        <ul className="divide-y text-sm">
          {requests.length === 0 ? (
            <li className="py-2 text-muted-foreground">No requests.</li>
          ) : null}
          {requests.map((request) => (
            <li
              key={request.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-medium">
                  {request.type === "export"
                    ? "Copy of my data"
                    : "Erase my account"}
                </span>
                <Badge
                  variant={
                    request.status === "pending"
                      ? "warning"
                      : request.status === "completed"
                        ? "success"
                        : "neutral"
                  }
                  className="capitalize"
                >
                  {request.status}
                </Badge>
                {request.erased_on ? (
                  <span className="text-muted-foreground">
                    Erased on {new Date(request.erased_on).toLocaleDateString()}
                  </span>
                ) : null}
              </span>
              <span className="flex gap-2">
                {request.export_ready ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={`/api/profile/data-requests/${request.id}/export`}>
                      Download
                    </a>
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
      </AccountSection>

      <AccountSection
        title="Get a copy of my data"
        description="We prepare a download of everything held on your account."
      >
        <form
          action={exportAction}
          className="flex flex-col gap-4 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            {passwordConfirmed ? (
              <p className="text-sm text-muted-foreground">
                You confirmed your password a few minutes ago, so it is not
                needed again.
              </p>
            ) : (
              <Field>
                <FieldLabel htmlFor="export_current_password">
                  Confirm your password
                </FieldLabel>
                <Input
                  id="export_current_password"
                  name="current_password"
                  type="password"
                  required
                  autoComplete="current-password"
                />
              </Field>
            )}
          </div>
          <Button type="submit" disabled={exporting}>
            {exporting ? "Requesting…" : "Request a copy"}
          </Button>
        </form>
      </AccountSection>

      <AccountSection
        title="Report a safety concern"
        description="Goes straight to the safeguarding team."
      >
        <form action={reportAction} className="space-y-4">
          <Field>
            <FieldLabel htmlFor="privacy_summary">What happened?</FieldLabel>
            <Textarea
              id="privacy_summary"
              name="summary"
              required
              minLength={12}
              maxLength={4000}
              rows={4}
              placeholder="Include names and dates if you can."
            />
            <FieldDescription>At least 12 characters.</FieldDescription>
          </Field>
          <Button type="submit" disabled={reporting}>
            {reporting ? "Sending…" : "Send to the safeguarding team"}
          </Button>
        </form>
      </AccountSection>

      <AccountSection
        title="Erase my account"
        description="Permanently remove your account and its data."
        danger
      >
        {ACCOUNT_ERASURE_ENABLED ? (
          <form action={deleteAction} className="space-y-4">
            <Alert className="border-destructive/30 bg-destructive/5 text-destructive">
              <TriangleAlert aria-hidden />
              <AlertTitle>You will be signed out everywhere</AlertTitle>
              <AlertDescription className="text-destructive/80">
                Your account is erased after 7 days; sign in before then to take
                it back.
              </AlertDescription>
            </Alert>
            <Field>
              <FieldLabel htmlFor="erase_current_password">
                Confirm your password
              </FieldLabel>
              <Input
                id="erase_current_password"
                name="current_password"
                type="password"
                required
                autoComplete="current-password"
              />
            </Field>
            <Button type="submit" variant="destructive" disabled={deleting}>
              {deleting ? "Erasing…" : "Erase my account"}
            </Button>
          </form>
        ) : (
          <Alert>
            <TriangleAlert aria-hidden />
            <AlertTitle>Temporarily unavailable</AlertTitle>
            <AlertDescription>
              {ACCOUNT_ERASURE_PAUSED_MESSAGE}
            </AlertDescription>
          </Alert>
        )}
      </AccountSection>
    </div>
  );
}

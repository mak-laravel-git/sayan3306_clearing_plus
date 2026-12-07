"use client";

import { useRouter } from "next/navigation";
import { createContext, useActionState, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

import {
  confirmTwoFactorAction,
  disableTwoFactorAction,
  enableTwoFactorAction,
  regenerateRecoveryCodesAction,
  type TwoFactorEnrollment,
} from "@/app/(account)/account/profile/actions";
import PasswordInput from "@/components/forms/password-input";
import { Check, Copy, Download, KeyRound, ShieldCheck, TriangleAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { useActionToast } from "@/hooks/use-action-toast";

const PasswordConfirmedContext = createContext(false);

/** Asks for the password only when it was not confirmed a few minutes ago in this browser. */
function ConfirmPasswordField({ id, label = "Confirm your password" }: { id: string; label?: string }) {
  const confirmed = useContext(PasswordConfirmedContext);
  if (confirmed) return null;

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <PasswordInput id={id} name="current_password" autoComplete="current-password" required />
    </div>
  );
}

function RecoveryCodesList({ codes }: { codes: string[] }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(codes.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy. Select the codes and copy them by hand.");
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([`${codes.join("\n")}
`], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "recovery-codes.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-3">
      <ul className="grid grid-cols-1 gap-2 rounded-xl border bg-muted/40 p-3 font-mono text-xs sm:grid-cols-2">
        {codes.map((code) => (
          <li key={code} className="rounded-md bg-background px-3 py-1.5 text-center break-all ring-1 ring-border">
            {code}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={copy}>
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={download}>
          <Download className="size-4" aria-hidden />
          Download
        </Button>
      </div>
    </div>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
        {number}
      </span>
      <div className="min-w-0 flex-1 space-y-3">
        <p className="pt-0.5 text-sm font-semibold">{title}</p>
        {children}
      </div>
    </div>
  );
}

function EnableTwoFactorFlow({ onEnabled }: { onEnabled: () => void }) {
  const router = useRouter();
  const [enrollment, setEnrollment] = useState<TwoFactorEnrollment | null>(
    null,
  );
  const [enableState, enableFormAction, enablePending] = useActionState(
    async (
      prev: Parameters<typeof enableTwoFactorAction>[0],
      formData: FormData,
    ) => {
      const result = await enableTwoFactorAction(prev, formData);
      if (result.ok && "secret" in result) {
        setEnrollment(result);
        toast.success("Scan the QR code and confirm to finish setup.");
        // The password was just confirmed: the page now knows, and stops asking for it.
        router.refresh();
      }
      return result;
    },
    null,
  );
  const [confirmState, confirmFormAction, confirmPending] = useActionState(
    confirmTwoFactorAction,
    null,
  );

  useActionToast(
    enableState && !enableState.ok
      ? { ok: false, message: enableState.message }
      : null,
  );
  useActionToast(confirmState);

  useEffect(() => {
    if (confirmState?.ok) {
      onEnabled();
    }
  }, [confirmState, onEnabled]);

  if (confirmState?.ok) {
    return null;
  }

  if (!enrollment) {
    return (
      <form action={enableFormAction} className="space-y-4">
        <div className="flex items-start gap-3 text-sm text-muted-foreground">
          <KeyRound className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <p>
            Use an authenticator app such as Google Authenticator or 1Password to get a second step at every sign-in.
          </p>
        </div>
        <ConfirmPasswordField id="enable_current_password" />
        <Button type="submit" disabled={enablePending}>
          {enablePending ? "Starting…" : "Enable two-factor authentication"}
        </Button>
      </form>
    );
  }

  return (
    <div className="space-y-7">
      <Step number={1} title="Scan this QR code with your authenticator app">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div
            className="shrink-0 rounded-2xl border bg-white p-3 shadow-sm [&_svg]:block [&_svg]:size-44 [&_svg]:max-w-full"
            // Generated server-side by Laravel's Fortify/Google2FA, not user input.
            dangerouslySetInnerHTML={{ __html: enrollment.qr_code_svg }}
          />
          <div className="min-w-0 space-y-2 text-sm text-muted-foreground">
            <p>Can&apos;t scan it? Enter this key in your app instead:</p>
            <code className="block rounded-lg border bg-muted/50 px-3 py-2 font-mono text-xs tracking-wider break-all text-foreground select-all">
              {enrollment.secret}
            </code>
          </div>
        </div>
      </Step>

      <Step number={2} title="Save your recovery codes">
        <Alert className="border-amber-500/40 bg-amber-500/10 text-amber-900">
          <TriangleAlert aria-hidden />
          <AlertTitle>Store these somewhere safe</AlertTitle>
          <AlertDescription className="text-amber-900/80">
            Each code can be used once if you lose access to your authenticator app.
          </AlertDescription>
        </Alert>
        <RecoveryCodesList codes={enrollment.recovery_codes} />
      </Step>

      <form action={confirmFormAction}>
        <Step number={3} title="Enter the 6-digit code from your app">
          <InputOTP maxLength={6} name="code" inputMode="numeric" autoComplete="one-time-code">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <Button type="submit" disabled={confirmPending}>
            {confirmPending ? "Confirming…" : "Confirm and enable"}
          </Button>
        </Step>
      </form>
    </div>
  );
}

function DisableTwoFactor({ onDisabled }: { onDisabled: () => void }) {
  const [state, formAction, pending] = useActionState(
    disableTwoFactorAction,
    null,
  );
  const [recoveryState, regenerateAction, regeneratePending] = useActionState(
    regenerateRecoveryCodesAction,
    null,
  );

  useActionToast(state);
  useActionToast(recoveryState);

  useEffect(() => {
    if (state?.ok) {
      onDisabled();
    }
  }, [state, onDisabled]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-success/15 text-emerald-700">
          <ShieldCheck className="size-5" aria-hidden />
        </span>
        <div className="space-y-0.5">
          <Badge variant="success">Enabled</Badge>
          <p className="text-sm text-muted-foreground">
            Sign-ins ask for a code from your authenticator app.
          </p>
        </div>
      </div>

      <form action={regenerateAction} className="space-y-3 border-t pt-5">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold">Recovery codes</p>
          <p className="text-sm text-muted-foreground">
            Generate a fresh set. The old codes stop working.
          </p>
        </div>
        {recoveryState?.ok && recoveryState.recovery_codes ? (
          <RecoveryCodesList codes={recoveryState.recovery_codes} />
        ) : null}
        <ConfirmPasswordField id="regen_current_password" />
        <Button type="submit" variant="outline" disabled={regeneratePending}>
          {regeneratePending ? "Regenerating…" : "Regenerate codes"}
        </Button>
      </form>

      <form action={formAction} className="space-y-3 border-t pt-5">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-destructive">Disable two-factor authentication</p>
          <p className="text-sm text-muted-foreground">
            Your account will be protected by your password alone.
          </p>
        </div>
        <ConfirmPasswordField id="disable_current_password" />
        <Button type="submit" variant="destructive" disabled={pending}>
          {pending ? "Disabling…" : "Disable two-factor authentication"}
        </Button>
      </form>
    </div>
  );
}

export function TwoFactorSection({
  enabled: initialEnabled,
  passwordConfirmed = false,
}: {
  enabled: boolean;
  /** The person typed their password in this browser a few minutes ago. */
  passwordConfirmed?: boolean;
}) {
  const [enabled, setEnabled] = useState(initialEnabled);

  return (
    <PasswordConfirmedContext.Provider value={passwordConfirmed}>
      {enabled ? (
        <DisableTwoFactor onDisabled={() => setEnabled(false)} />
      ) : (
        <EnableTwoFactorFlow onEnabled={() => setEnabled(true)} />
      )}
    </PasswordConfirmedContext.Provider>
  );
}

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
import { KeyRound, ShieldCheck, TriangleAlert } from "lucide-react";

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
import { Separator } from "@/components/ui/separator";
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
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl border bg-muted/40 p-4 font-mono text-sm sm:grid-cols-4">
      {codes.map((code) => (
        <li key={code}>{code}</li>
      ))}
    </ul>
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
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm font-semibold">1. Scan this QR code</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div
            className="w-fit rounded-xl border bg-white p-3 [&_svg]:size-40"
            // Generated server-side by Laravel's Fortify/Google2FA, not user input.
            dangerouslySetInnerHTML={{ __html: enrollment.qr_code_svg }}
          />
          <p className="text-sm text-muted-foreground">
            Can&apos;t scan it? Enter this key manually:
            <code className="mt-1.5 block w-fit rounded-md bg-muted px-2 py-1 font-mono text-xs break-all text-foreground">
              {enrollment.secret}
            </code>
          </p>
        </div>
      </div>

      <Separator />

      <div className="space-y-3">
        <p className="text-sm font-semibold">2. Save your recovery codes</p>
        <Alert className="border-amber-500/40 bg-amber-500/10 text-amber-900">
          <TriangleAlert aria-hidden />
          <AlertTitle>Store these somewhere safe</AlertTitle>
          <AlertDescription className="text-amber-900/80">
            Each code can be used once if you lose access to your authenticator app.
          </AlertDescription>
        </Alert>
        <RecoveryCodesList codes={enrollment.recovery_codes} />
      </div>

      <Separator />

      <form action={confirmFormAction} className="space-y-4">
        <p className="text-sm font-semibold">3. Confirm the code from your app</p>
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

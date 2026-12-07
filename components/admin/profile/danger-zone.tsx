"use client";

import { useActionState, useState } from "react";

import { deleteAccountAction } from "@/app/(account)/account/profile/actions";
import PasswordInput from "@/components/forms/password-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useActionToast } from "@/hooks/use-action-toast";
import {
  ACCOUNT_ERASURE_ENABLED,
  ACCOUNT_ERASURE_PAUSED_MESSAGE,
} from "@/lib/account/erasure";

export function DangerZone() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(
    deleteAccountAction,
    null,
  );

  useActionToast(state);

  if (!ACCOUNT_ERASURE_ENABLED) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          {ACCOUNT_ERASURE_PAUSED_MESSAGE}
        </p>
        <Button variant="destructive" disabled>
          Delete account
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete account</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete your account?</DialogTitle>
          <DialogDescription>
            This cannot be undone. Confirm your password to permanently delete
            your account and revoke all sessions.
          </DialogDescription>
        </DialogHeader>

        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="delete_current_password">Password</Label>
            <PasswordInput
              id="delete_current_password"
              name="current_password"
              autoComplete="current-password"
              required
            />
          </div>

          <DialogFooter>
            <Button type="submit" variant="destructive" disabled={pending}>
              {pending ? "Deleting…" : "Permanently delete account"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

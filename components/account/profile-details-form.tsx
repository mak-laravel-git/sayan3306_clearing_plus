"use client";

import { useActionState, useState } from "react";

import { updateProfileAction } from "@/app/(account)/account/profile/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActionToast } from "@/hooks/use-action-toast";
import type { User } from "@/types/auth";

/** The two things a person edits here: name and sign-in email. Changing the email asks for the password. */
export function ProfileDetailsForm({ user }: { user: User }) {
  const [state, formAction, pending] = useActionState(updateProfileAction, null);
  const [email, setEmail] = useState(user.email);
  const emailChanged = email.trim().toLowerCase() !== user.email.trim().toLowerCase();

  useActionToast(state);

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" defaultValue={user.name} autoComplete="name" required className="h-10" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required className="h-10" />
      </div>
      {emailChanged ? (
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="profile-current-password">Current password</Label>
          <Input id="profile-current-password" name="current_password" type="password" autoComplete="current-password" required className="h-10 sm:max-w-sm" />
          <p className="text-xs text-muted-foreground">Confirm your password to change the sign-in email. We will ask you to verify the new address.</p>
        </div>
      ) : null}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}

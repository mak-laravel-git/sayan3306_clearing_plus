"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import PasswordInput from "@/components/forms/password-input";
import { RouteReady } from "@/components/transitions/route-ready";
import { useTransitionRouter } from "@/components/transitions/transition-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client";

type Invitation = {
  player_first_name: string;
  email: string;
  guardian_name?: string | null;
  relationship?: string | null;
  expires_at: string;
  account_exists: boolean;
};

/**
 * What a guardian sees after opening the emailed link. A new guardian makes an
 * account and gives consent in one step; one who already has an account signs
 * in and links from here.
 */
export function GuardianInviteForm({ token, invitation }: { token: string; invitation: Invitation | null }) {
  const router = useTransitionRouter();
  const [name, setName] = useState(invitation?.guardian_name ?? "");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [terms, setTerms] = useState(false);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);

  if (invitation === null) {
    return (
      <Card>
        <RouteReady />
        <CardHeader>
          <CardTitle>This invitation is no longer open</CardTitle>
          <CardDescription>It may have been used or may have run out after 48 hours. Ask the player to send a new one.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  async function createAccount(event: React.FormEvent) {
    event.preventDefault();

    if (password !== confirmation) {
      toast.error("Passwords do not match.");
      return;
    }

    setBusy(true);
    const result = await postAuthApi<{ verification_required: true; email: string } | { user: unknown }>(`/api/guardian-invitations/${token}/accept`, {
      name,
      password,
      password_confirmation: confirmation,
      accept_terms: terms,
      consent,
    });
    setBusy(false);

    if (!result.ok) {
      toast.error(firstAuthErrorMessage(result.error), { duration: 4000 });
      return;
    }

    if ("verification_required" in result.data) {
      sessionStorage.setItem("verify_email", result.data.email);
      toast.success("Thank you. Check your email for the code.");
      router.push("/verify-email");
      return;
    }

    toast.success("Thank you. Your consent is recorded.");
    router.push("/guardian");
  }

  async function linkExisting() {
    setBusy(true);
    const result = await postAuthApi<{ linked: true }>(`/api/guardian-invitations/${token}/link`, {});
    setBusy(false);

    if (!result.ok) {
      toast.error(firstAuthErrorMessage(result.error), { duration: 4000 });
      return;
    }

    toast.success("You are now linked. Your consent is recorded.");
    router.push("/guardian");
  }

  return (
    <Card>
      <RouteReady />
      <CardHeader>
        <CardTitle className="text-2xl">{invitation.player_first_name} asked you to be their guardian</CardTitle>
        <CardDescription>
          {invitation.player_first_name} is under 18{invitation.relationship ? ` and named you as their ${invitation.relationship.toLowerCase()}` : ""}. With your consent their name, photo and football
          profile can be shown to verified clubs on Clearing+. You can withdraw consent at any time and the profile is hidden at once.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="rounded-lg bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">
          After you accept, you verify your email, add your phone number and send us a photo ID and proof of your relationship. Our team checks them. Your consent counts once you are verified.
        </p>
        <div className="rounded-lg border p-3 text-sm">
          <p className="font-medium">What you will be able to see</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            <li>Your young player&apos;s registration progress and payment.</li>
            <li>Which clubs have submitted Claims, and the Placement Manager&apos;s messages.</li>
            <li>The consent you give, which you can withdraw at any time.</li>
          </ul>
          <p className="mt-2 text-muted-foreground">Clubs never see your contact details or {invitation.player_first_name}&apos;s. Every approach goes through a Player Placement Manager.</p>
        </div>
        {invitation.account_exists ? (
          <div className="space-y-3 text-sm">
            <p>There is already an account for {invitation.email}. Sign in with it, then confirm here.</p>
            <label className="flex items-start gap-2">
              <Checkbox className="mt-1" checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} />
              <span>I am this player&apos;s parent or guardian and I give my consent.</span>
            </label>
            <div className="flex gap-2">
              <Button asChild variant="outline">
                <Link href={`/login?next=${encodeURIComponent(`/guardian-invite/${token}`)}`}>Sign in</Link>
              </Button>
              <Button disabled={busy || !consent} onClick={linkExisting}>
                Confirm and link
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={createAccount} className="space-y-4">
            <p className="text-sm text-muted-foreground">Your account will use {invitation.email}.</p>
            <Input required placeholder="Your name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            <PasswordInput autoComplete="new-password" placeholder="Password (12 characters or more)" value={password} onChange={(event) => setPassword(event.target.value)} />
            <PasswordInput autoComplete="new-password" placeholder="Confirm password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} />
            <label className="flex items-start gap-2 text-sm">
              <Checkbox className="mt-1" checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} />
              <span>I am this player&apos;s parent or guardian and I give my consent.</span>
            </label>
            <label className="flex items-start gap-2 text-sm">
              <Checkbox className="mt-1" checked={terms} onCheckedChange={(checked) => setTerms(checked === true)} />
              <span>I agree to the terms and the privacy notice.</span>
            </label>
            <Button type="submit" className="w-full" disabled={busy || !consent || !terms}>
              {busy ? "Sending…" : "Give consent and create my account"}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}

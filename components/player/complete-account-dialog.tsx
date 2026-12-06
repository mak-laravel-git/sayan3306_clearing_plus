"use client";

import { ArrowRight, ShieldAlert } from "lucide-react";
import { useState } from "react";

import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PLAYER_COMPLETE_PATH } from "@/lib/auth/portals";

/**
 * Shown over the dashboard until the account is verified. It can be closed to look around,
 * and opens again on the next visit; nothing else unlocks until the registration is done.
 */
export function CompleteAccountDialog({ firstName, waiting, nextLabel }: { firstName: string; waiting: boolean; nextLabel: string | null }) {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="items-start gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShieldAlert className="size-5" aria-hidden />
          </span>
          <DialogTitle className="font-display text-xl">{waiting ? "Your account is under review" : `Complete your account, ${firstName}`}</DialogTitle>
          <DialogDescription className="text-sm leading-6">
            {waiting
              ? "Our team is checking your registration. Claims, messages and the rest of your dashboard open as soon as you are approved."
              : `Your profile, Claims, messages and Job+ stay locked until your account is verified.${nextLabel ? ` Next step: ${nextLabel}.` : ""}`}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>
            Later
          </Button>
          {waiting ? null : (
            <Button asChild>
              <Link href={PLAYER_COMPLETE_PATH}>
                Complete account <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

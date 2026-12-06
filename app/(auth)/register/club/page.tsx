import type { Metadata } from "next";
import { Building2 } from "lucide-react";

import TextLink from "@/components/forms/text-link";
import { AuthPanel } from "@/components/auth/auth-panel";
import { RouteReady } from "@/components/transitions/route-ready";

export const metadata: Metadata = {
  title: "Club registration is coming soon",
  robots: { index: false, follow: false },
};

/** Club sign-up opens after the player registration. Pre-registered clubs can already activate through the finder. */
export default function ClubComingSoonPage() {
  return (
    <AuthPanel
      eyebrow="Clubs"
      title="Club registration is coming soon"
      description="We are opening Clearing+ to players first. Club accounts follow shortly."
      footer={
        <>
          Back to <TextLink href="/register">choose how to join</TextLink>
        </>
      }
    >
      <RouteReady />
      <div className="flex items-start gap-4 rounded-2xl border border-border bg-muted/50 p-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Building2 className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 space-y-3 text-sm leading-6 text-muted-foreground">
          <p>
            Is your club already on our pre-registered list? You can still{" "}
            <TextLink href="/activate-club">find your club and activate it</TextLink> with the code we send to its official email.
          </p>
          <p>
            Questions about the Founding Club programme? Write to{" "}
            <a href="mailto:clubs@clearingplus.com" className="font-medium text-foreground underline underline-offset-4">
              clubs@clearingplus.com
            </a>
            .
          </p>
        </div>
      </div>
    </AuthPanel>
  );
}

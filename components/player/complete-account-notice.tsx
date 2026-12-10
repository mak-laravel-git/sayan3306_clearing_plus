"use client";

import { ArrowRight, Clock, ShieldAlert, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { PLAYER_COMPLETE_PATH } from "@/lib/auth/portals";

/** How long closing the notice hides it. After this it comes back, until the account is verified. */
const SNOOZE_MS = 24 * 60 * 60 * 1000;
const CHANGED = "complete-notice-change";

const storageKey = (userId: string | number) => `complete-notice:${userId}`;

function snoozed(userId: string | number): boolean {
  const until = Number(window.localStorage.getItem(storageKey(userId)));
  return Number.isFinite(until) && until > Date.now();
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(CHANGED, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(CHANGED, listener);
  };
}

type Props = {
  userId: string | number;
  waiting: boolean;
  nextLabel: string | null;
  done: number;
  total: number;
};

/**
 * A small notice in the bottom corner until the account is verified. It never covers the page or
 * stops anything else: no overlay, no focus trap. It lives in the dashboard layout, so moving
 * between pages does not lose it. Closing it hides it for a day on this device; it is not shown on
 * the registration page itself, where the person is already doing the work.
 */
export function CompleteAccountNotice({ userId, waiting, nextLabel, done, total }: Props) {
  const pathname = usePathname();
  // The server cannot read localStorage, so it renders the notice hidden; the browser decides after hydrating.
  const hidden = useSyncExternalStore(
    subscribe,
    () => snoozed(userId),
    () => true,
  );

  if (hidden || pathname.startsWith("/player/registration")) return null;

  function dismiss() {
    window.localStorage.setItem(storageKey(userId), String(Date.now() + SNOOZE_MS));
    window.dispatchEvent(new Event(CHANGED));
  }

  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const Icon = waiting ? Clock : ShieldAlert;

  return (
    <aside
      role="status"
      aria-live="polite"
      className="fixed inset-x-3 bottom-3 z-40 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b1d33] via-[#0f1f3d] to-[#0e8a4f] text-white shadow-2xl shadow-black/30 animate-in fade-in slide-in-from-bottom-4 duration-300 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[22rem] motion-reduce:animate-none"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="absolute top-2 right-2 inline-flex size-8 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
      >
        <X className="size-4" aria-hidden />
      </button>

      <div className="flex gap-3 p-4 pr-10">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="font-display text-base leading-tight font-semibold">
            {waiting ? "Your account is under review" : "Complete your account"}
          </p>
          <p className="mt-1 text-[13px] leading-5 text-white/75">
            {waiting
              ? "We will email you when there is a decision. The rest of your dashboard opens once you are approved."
              : `Claims, messages and Job+ unlock once your account is verified.${nextLabel ? ` Next: ${nextLabel}.` : ""}`}
          </p>
        </div>
      </div>

      {waiting ? null : (
        <div className="flex items-center gap-3 border-t border-white/10 bg-black/15 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/20" role="img" aria-label={`${done} of ${total} steps done`}>
              <div className="h-full rounded-full bg-white" style={{ width: `${Math.max(percent, 4)}%` }} />
            </div>
            <p className="mt-1.5 text-[11px] text-white/65">
              {done} of {total} steps done
            </p>
          </div>
          <Link
            href={PLAYER_COMPLETE_PATH}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-semibold text-secondary transition hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
          >
            Complete
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      )}
    </aside>
  );
}

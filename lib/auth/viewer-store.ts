"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useSyncExternalStore } from "react";

import { readViewerHint, VIEWER_HINT_COOKIE } from "@/lib/auth/viewer-hint";
import type { UserSummary } from "@/lib/nav";

type Viewer =
  | { status: "loading" }
  | { status: "guest" }
  | { status: "user"; user: UserSummary };

const GUEST: Viewer = { status: "guest" };
const LOADING: Viewer = { status: "loading" };
const FRESH_FOR_MS = 120_000;
const RETRY_AFTER_MS = 30_000;

let state: Viewer = GUEST;
let activeHint: string | null = null;
let rejectedHint: string | null = null;
let nextCheckAt = 0;
let inflight: AbortController | null = null;
const listeners = new Set<() => void>();

function publish(next: Viewer) {
  if (state === next) return;
  state = next;
  listeners.forEach((listener) => listener());
}

async function refreshViewer(): Promise<void> {
  const hint = readViewerHint(document.cookie);
  if (hint !== activeHint) {
    activeHint = hint;
    rejectedHint = null;
    nextCheckAt = 0;
    inflight?.abort();
    inflight = null;
    publish(hint ? LOADING : GUEST);
  }

  if (!hint || rejectedHint === hint || inflight || Date.now() < nextCheckAt) return;

  const request = new AbortController();
  inflight = request;
  if (state.status === "guest") publish(LOADING);

  try {
    const response = await fetch("/api/auth/viewer", {
      cache: "no-store",
      mode: "same-origin",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(10_000)]),
    });
    const body = response.ok ? (await response.json()) as { user?: UserSummary } : null;
    if (request.signal.aborted || hint !== readViewerHint(document.cookie)) return;

    if (body?.user) {
      nextCheckAt = Date.now() + FRESH_FOR_MS;
      publish({ status: "user", user: body.user });
    } else if (response.status === 401) {
      rejectedHint = hint;
      publish(GUEST);
    } else {
      nextCheckAt = Date.now() + RETRY_AFTER_MS;
      publish(GUEST);
    }
  } catch {
    if (!request.signal.aborted && hint === readViewerHint(document.cookie)) {
      nextCheckAt = Date.now() + RETRY_AFTER_MS;
      publish(GUEST);
    }
  } finally {
    if (inflight === request) {
      inflight = null;
      // A login or logout in another tab may have changed the cookie during this request.
      if (hint !== readViewerHint(document.cookie) && listeners.size > 0) void refreshViewer();
    }
  }
}

const sync = () => { void refreshViewer(); };
const syncWhenVisible = () => { if (document.visibilityState === "visible") sync(); };
const syncCookie = (event: CookieChangeEvent) => {
  if ([...event.changed, ...event.deleted].some(({ name }) => name === VIEWER_HINT_COOKIE)) sync();
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", syncWhenVisible);
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", sync);
    window.cookieStore?.addEventListener("change", syncCookie);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      document.removeEventListener("visibilitychange", syncWhenVisible);
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", sync);
      window.cookieStore?.removeEventListener("change", syncCookie);
    }
  };
}

export function useViewer(): Viewer {
  const pathname = usePathname();

  useLayoutEffect(() => {
    sync();
  }, [pathname]);

  return useSyncExternalStore(subscribe, () => state, () => GUEST);
}

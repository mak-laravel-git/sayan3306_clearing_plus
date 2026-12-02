// This marker only tells the browser whether there is a session to check.
export const VIEWER_HINT_COOKIE = process.env.NODE_ENV === "production" ? "__Host-viewer_hint" : "viewer_hint";

export function viewerHintCookieOptions(sessionEndsAt: number) {
  return {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: new Date(sessionEndsAt),
  };
}

export function readViewerHint(cookies: string): string | null {
  const prefix = `${VIEWER_HINT_COOKIE}=`;
  const value = cookies.split(";").find((cookie) => cookie.trimStart().startsWith(prefix))?.trimStart().slice(prefix.length);
  return value && /^[a-f0-9]{32}$/.test(value) ? value : null;
}

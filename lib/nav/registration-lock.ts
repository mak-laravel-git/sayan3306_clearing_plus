/**
 * Until the registration is approved a player works only on the registration itself.
 * These pages open later. The player layout sends a typed address back to the hub and the API
 * refuses the calls as well, so hiding the menu entry is never the protection.
 */
export const PLAYER_LOCKED_PATHS = [
  "/player/profile",
  "/player/videos",
  "/player/claims",
  "/player/messages",
  "/player/job-plus",
  "/player/jobs",
] as const;

export function isLockedPlayerPath(pathname: string): boolean {
  return PLAYER_LOCKED_PATHS.some((locked) => pathname === locked || pathname.startsWith(`${locked}/`));
}

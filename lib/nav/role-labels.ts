import type { UserRole } from "@/types/auth"

/** How a role is written next to a person's name. */
export const ROLE_LABELS: Record<UserRole, string> = {
  platform_super_admin: "Super administrator",
  platform_admin: "Platform administrator",
  ppm: "Placement manager",
  player: "Player",
  guardian: "Guardian",
  club_admin: "Club admin",
  club_user: "Club user",
  employer: "Employer",
}

export function roleLabel(role: UserRole | string | null | undefined): string {
  return role && role in ROLE_LABELS ? ROLE_LABELS[role as UserRole] : ""
}

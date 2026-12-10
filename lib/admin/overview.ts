import "server-only";

import { unstable_rethrow } from "next/navigation";

import { authedRequest } from "@/lib/auth/api";

/**
 * The admin dashboard's numbers, read from the real tables by the API. A section the
 * signed-in person may not see is left out by the API, so every field here can be missing.
 */
export type AdminOverview = {
  generated_at: string;
  queue: {
    registrations?: number;
    consent_pending?: number;
    guardians?: number;
    safeguarding?: number | null;
  };
  stats: {
    fees_month_to_date?: string;
    fees_week?: string;
    fees_12_months?: string;
    registered_players?: number;
    new_players_this_month?: number;
    open_guardian_invitations?: number;
    grassroots_fund_minor?: number;
  };
};

/** A failed call hides the numbers instead of failing the dashboard. */
export async function getAdminOverviewOrNull(): Promise<AdminOverview | null> {
  try {
    return await authedRequest<AdminOverview>("get", "/admin/overview");
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
}

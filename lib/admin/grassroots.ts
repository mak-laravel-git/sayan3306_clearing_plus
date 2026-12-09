import "server-only";

import { authedRequest } from "@/lib/auth/api";

/**
 * Grassroots clubs: the places a player nominates. Admin creates the record, links nominations to it,
 * merges duplicates and verifies it. Money is only paid to a Verified club.
 */

export type GrassrootsClubRow = {
  id: number;
  name: string;
  country: string;
  town_city: string;
  postcode: string | null;
  address: string | null;
  status: "unverified" | "verified" | "merged";
  affiliation_proof: string | null;
  officer: { name: string | null; role: string | null; email: string | null; phone: string | null };
  bank: { on_file: boolean; ending: string | null; confirmation: string | null };
  verified_at: string | null;
  nominations: number;
};

export type GrassrootsNomination = {
  player: { id: number; name: string | null; email: string | null };
  name: string;
  country: string | null;
  town_city: string | null;
  postcode: string | null;
  contact_name: string | null;
  contact_email: string | null;
};

export type GrassrootsClubDetail = Omit<GrassrootsClubRow, "nominations"> & {
  players: { id: number; name: string | null; email: string | null }[];
  totals: Record<string, { minor: number; amount: string }>;
  missing_for_verification: string[];
};

export const getGrassrootsClubs = async () => (await authedRequest<{ clubs: GrassrootsClubRow[] }>("get", "/admin/grassroots-clubs?per_page=100")).clubs;
export const getGrassrootsNominations = async () => (await authedRequest<{ nominations: GrassrootsNomination[] }>("get", "/admin/grassroots-clubs/nominations")).nominations;
export const getGrassrootsClub = async (id: number) => (await authedRequest<{ club: GrassrootsClubDetail }>("get", `/admin/grassroots-clubs/${id}`)).club;

export const createGrassrootsClub = (body: Record<string, unknown>) => authedRequest<unknown>("post", "/admin/grassroots-clubs", body);
export const updateGrassrootsClub = (id: number, body: Record<string, unknown>) => authedRequest<unknown>("put", `/admin/grassroots-clubs/${id}`, body);
export const linkGrassrootsPlayer = (id: number, playerId: number) => authedRequest<unknown>("post", `/admin/grassroots-clubs/${id}/link-player`, { player_id: playerId });
export const verifyGrassrootsClub = (id: number) => authedRequest<unknown>("post", `/admin/grassroots-clubs/${id}/verify`);
export const mergeGrassrootsClub = (id: number, intoId: number) => authedRequest<unknown>("post", `/admin/grassroots-clubs/${id}/merge`, { into_id: intoId });
export const payGrassrootsQuarter = (batch: string) => authedRequest<unknown>("post", "/admin/grassroots-clubs/payouts", { batch });

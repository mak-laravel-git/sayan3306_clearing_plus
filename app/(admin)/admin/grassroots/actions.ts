"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { requirePermission } from "@/lib/auth/dal";
import {
  createGrassrootsClub,
  linkGrassrootsPlayer,
  mergeGrassrootsClub,
  payGrassrootsQuarter,
  updateGrassrootsClub,
  verifyGrassrootsClub,
} from "@/lib/admin/grassroots";

/** Each action checks the right again: a server action is a public endpoint. */
async function run(fallback: string, work: () => Promise<string>): Promise<ActionResult> {
  try {
    await requirePermission("registrations.review", "admin");
    const message = await work();
    revalidatePath("/admin/grassroots");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

export async function createClubAction(body: Record<string, unknown>): Promise<ActionResult> {
  return run("Unable to create the club.", async () => {
    await createGrassrootsClub(body);
    return "Grassroots club created.";
  });
}

export async function updateClubAction(id: number, body: Record<string, unknown>): Promise<ActionResult> {
  return run("Unable to save the club.", async () => {
    await updateGrassrootsClub(id, body);
    return "Club saved.";
  });
}

export async function linkPlayerAction(clubId: number, playerId: number): Promise<ActionResult> {
  return run("Unable to link the player.", async () => {
    await linkGrassrootsPlayer(clubId, playerId);
    return "Player linked.";
  });
}

export async function verifyClubAction(id: number): Promise<ActionResult> {
  return run("Unable to verify the club.", async () => {
    await verifyGrassrootsClub(id);
    return "Club verified. Held contributions are released.";
  });
}

export async function mergeClubAction(id: number, intoId: number): Promise<ActionResult> {
  return run("Unable to merge the clubs.", async () => {
    await mergeGrassrootsClub(id, intoId);
    return "Clubs merged.";
  });
}

export async function payQuarterAction(batch: string): Promise<ActionResult> {
  return run("Unable to record the payout.", async () => {
    await payGrassrootsQuarter(batch);
    return "Payout recorded.";
  });
}

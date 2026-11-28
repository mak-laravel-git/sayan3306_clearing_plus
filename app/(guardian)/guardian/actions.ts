"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { grantConsent, withdrawConsent } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

async function run(playerId: number, fallback: string, work: (id: number) => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await requirePortal("guardian");
    await work(playerId);
    revalidatePath("/guardian");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

export const withdrawConsentAction = (playerId: number) =>
  run(playerId, "Unable to withdraw consent.", withdrawConsent, "Consent withdrawn. The profile is hidden from clubs.");

export const grantConsentAction = (playerId: number) =>
  run(playerId, "Unable to give consent.", grantConsent, "Consent given.");

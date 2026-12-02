"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { grantConsent, reportConcern, withdrawConsent } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

async function run(playerId: number, fallback: string, work: (id: number) => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await requirePortal("guardian");
    await work(playerId);
    revalidatePath("/guardian");
    revalidatePath("/guardian/consent");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

// A server action has to be a plain async function, not an arrow assigned to a constant.
export async function withdrawConsentAction(playerId: number): Promise<ActionResult> {
  return run(playerId, "Unable to withdraw consent.", withdrawConsent, "Consent withdrawn. The profile is hidden from clubs.");
}

export async function grantConsentAction(playerId: number): Promise<ActionResult> {
  return run(playerId, "Unable to give consent.", grantConsent, "Consent given.");
}

export async function reportConcernAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  try {
    await requirePortal("guardian");
    const category = String(formData.get("category") ?? "").trim();
    const summary = String(formData.get("summary") ?? "");
    await reportConcern(summary, category);
    revalidatePath("/guardian/safeguarding");
    return { ok: true, message: "Thank you. Your report went to our safeguarding team." };
  } catch (error) {
    return toResult(error, "Unable to send the report.");
  }
}

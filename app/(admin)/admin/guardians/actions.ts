"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { decideGuardian } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";

/** Each action checks the right again: a server action is a public endpoint. */
export async function decideGuardianAction(id: number, action: "approve" | "request-changes" | "reject" | "revoke", reason?: string): Promise<ActionResult> {
  try {
    await requirePermission("guardians.review", "admin");
    await decideGuardian(id, action, reason?.trim() || undefined);
    revalidatePath("/admin/guardians");

    return {
      ok: true,
      message: {
        approve: "Guardian verified. Their consent now counts.",
        "request-changes": "The guardian has been asked for changes.",
        reject: "The guardian was not verified.",
        revoke: "Verification removed. The players they stood for are hidden.",
      }[action],
    };
  } catch (error) {
    return toResult(error, "Unable to save the decision.");
  }
}

"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { setInterestStatus, type InterestRow } from "@/lib/admin/interest";
import { requirePermission } from "@/lib/auth/dal";

export async function setInterestStatusAction(id: number, status: InterestRow["status"]): Promise<ActionResult> {
  try {
    await requirePermission("registrations.review", "admin");
    await setInterestStatus(id, status);
    revalidatePath("/admin/register-interest");

    return { ok: true, message: "Status saved." };
  } catch (error) {
    return toResult(error, "Unable to save the status.");
  }
}

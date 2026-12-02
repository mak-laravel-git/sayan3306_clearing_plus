"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { cancelDataRequest, createDataRequest, reportConcern } from "@/lib/account/api";
import { deleteSession } from "@/lib/auth/auth-cookies";
import { requireUser } from "@/lib/auth/dal";

export async function requestExportAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  try {
    await requireUser();
    await createDataRequest("export", String(formData.get("current_password") ?? ""));
    revalidatePath("/account/privacy");
    return { ok: true, message: "Request received. We prepare your data within 30 days." };
  } catch (error) {
    return toResult(error, "Unable to make the request.");
  }
}

export async function requestDeletionAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  try {
    await requireUser();
    await createDataRequest("deletion", String(formData.get("current_password") ?? ""));
  } catch (error) {
    return toResult(error, "Unable to make the request.");
  }

  // The API ended every session of this account, this one included.
  await deleteSession();
  redirect("/login");
}

export async function cancelRequestAction(id: number): Promise<ActionResult> {
  try {
    await requireUser();
    await cancelDataRequest(id);
    revalidatePath("/account/privacy");
    return { ok: true, message: "Request cancelled." };
  } catch (error) {
    return toResult(error, "Unable to cancel the request.");
  }
}

export async function reportConcernAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  try {
    await requireUser();
    await reportConcern(String(formData.get("summary") ?? ""));
    return { ok: true, message: "Thank you. Your report went to our safeguarding team." };
  } catch (error) {
    return toResult(error, "Unable to send the report.");
  }
}

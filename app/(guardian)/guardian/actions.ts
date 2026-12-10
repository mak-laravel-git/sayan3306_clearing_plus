"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { toResult, type ActionResult } from "@/lib/actions/result";
import {
  deleteGuardianDocument,
  grantConsent,
  payForPlayer,
  renewForPlayer,
  reportConcern,
  saveGuardianProfile,
  submitGuardianVerification,
  uploadGuardianDocument,
  withdrawConsent,
  type GuardianProfileInput,
} from "@/lib/account/api";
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
    const files = formData.getAll("attachments").filter((file): file is File => file instanceof File && file.size > 0);
    await reportConcern(summary, category, files);
    revalidatePath("/guardian/safeguarding");
    return { ok: true, message: "Thank you. Your report went to our safeguarding team." };
  } catch (error) {
    return toResult(error, "Unable to send the report.");
  }
}

export async function saveGuardianProfileAction(input: GuardianProfileInput): Promise<ActionResult> {
  try {
    await requirePortal("guardian");
    await saveGuardianProfile(input);
    revalidatePath("/guardian");
    return { ok: true, message: "Details saved." };
  } catch (error) {
    return toResult(error, "Unable to save your details.");
  }
}

export async function uploadGuardianDocumentAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  try {
    await requirePortal("guardian");

    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose a file." };

    const body = new FormData();
    body.set("type", String(formData.get("type") ?? ""));
    body.set("file", file);
    await uploadGuardianDocument(body);

    revalidatePath("/guardian");
    return { ok: true, message: "Document saved." };
  } catch (error) {
    return toResult(error, "Unable to upload the document.");
  }
}

export async function deleteGuardianDocumentAction(id: number): Promise<ActionResult> {
  try {
    await requirePortal("guardian");
    await deleteGuardianDocument(id);
    revalidatePath("/guardian");
    return { ok: true, message: "Document deleted." };
  } catch (error) {
    return toResult(error, "Unable to delete the document.");
  }
}

export async function submitGuardianAction(): Promise<ActionResult> {
  try {
    await requirePortal("guardian");
    await submitGuardianVerification();
    revalidatePath("/guardian");
    return { ok: true, message: "Sent for review. We will email you the outcome." };
  } catch (error) {
    return toResult(error, "Unable to send it for review.");
  }
}

/** Sends the guardian to Stripe's page; the money counts once Stripe's signed webhook arrives. */
async function checkout(playerId: number, start: (id: number) => Promise<{ checkout_url: string | null }>, fallback: string): Promise<ActionResult> {
  let url: string | null = null;
  const result = await run(playerId, fallback, async (id) => {
    url = (await start(id)).checkout_url;
  }, "Payment received.");

  revalidatePath("/guardian/pay");
  if (result.ok && url) redirect(url);

  return result;
}

export async function payForPlayerAction(playerId: number): Promise<ActionResult> {
  return checkout(playerId, payForPlayer, "Unable to start the payment.");
}

export async function renewForPlayerAction(playerId: number): Promise<ActionResult> {
  return checkout(playerId, renewForPlayer, "Unable to start the renewal.");
}

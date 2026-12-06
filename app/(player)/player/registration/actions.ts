"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { requirePortal } from "@/lib/auth/dal";
import {
  payRegistration,
  resubmitRegistration,
  saveJobPlusInterest,
  saveRegistrationProfile,
  saveReleasingClub,
} from "@/lib/registration/api";

/** Each action checks the portal again: a server action is a public endpoint. */
async function run(fallback: string, work: () => Promise<string>): Promise<ActionResult> {
  try {
    await requirePortal("player");
    const message = await work();
    revalidatePath("/player", "layout");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

export async function saveProfileAction(body: Record<string, unknown>): Promise<ActionResult> {
  return run("Unable to save your profile.", async () => {
    await saveRegistrationProfile(body);
    return "Profile saved.";
  });
}

export async function saveClubAction(body: Record<string, unknown>): Promise<ActionResult> {
  return run("Unable to save your releasing club.", async () => {
    await saveReleasingClub(body);
    return "Releasing club saved.";
  });
}

/** The amount is never sent: the API works it out from the releasing club. */
export async function payAction(): Promise<ActionResult> {
  return run("Unable to take the payment.", async () => {
    await payRegistration();
    return "Payment received. Your registration is now with our team.";
  });
}

export async function resubmitAction(): Promise<ActionResult> {
  return run("Unable to send it back.", async () => {
    await resubmitRegistration();
    return "Sent back for review.";
  });
}

export async function jobPlusAction(interested: boolean): Promise<ActionResult> {
  return run("Unable to save your answer.", async () => {
    await saveJobPlusInterest(interested);
    return interested ? "Noted. We will tell you when Job+ opens." : "No problem. You can change this any time.";
  });
}

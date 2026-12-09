"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { requirePortal } from "@/lib/auth/dal";
import {
  abandonPayment,
  payRegistration,
  withdrawRegistration,
  renewRegistration,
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

/**
 * The amount is never sent: the API works it out from the releasing club. With Stripe this ends by
 * sending the person to Stripe's own page; the money only counts once Stripe's signed webhook arrives.
 */
async function startCheckout(fallback: string, start: () => Promise<{ checkout_url: string | null }>, doneMessage: string): Promise<ActionResult> {
  let url: string | null = null;
  const result = await run(fallback, async () => {
    url = (await start()).checkout_url;
    return doneMessage;
  });

  // Outside the try: redirect() works by throwing.
  if (result.ok && url) redirect(url);

  return result;
}

export async function payAction(): Promise<ActionResult> {
  return startCheckout("Unable to start the payment.", payRegistration, "Payment received. Your registration is now with our team.");
}

export async function renewAction(body: { confirm_details: boolean; confirm_no_contract: boolean; details_changed: boolean }): Promise<ActionResult> {
  return startCheckout("Unable to start the renewal.", () => renewRegistration(body), "Renewed for another twelve months.");
}

/** Back from Stripe without paying: the open payment page is shown as cancelled, not failed. */
export async function abandonPaymentAction(): Promise<ActionResult> {
  return run("Unable to update the payment.", async () => {
    await abandonPayment();
    return "Payment cancelled. Nothing was charged.";
  });
}

export async function withdrawAction(): Promise<ActionResult> {
  return run("Unable to withdraw your registration.", async () => {
    await withdrawRegistration();
    return "Your registration was withdrawn and your fee is being refunded.";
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
    return interested ? "Noted. We will be in touch about Job+." : "No problem. You can change this any time.";
  });
}

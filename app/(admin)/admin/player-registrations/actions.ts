"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { requirePermission } from "@/lib/auth/dal";
import { approveRegistration, rejectRegistration, requestRegistrationChanges, retryRegistrationRefund, unverifyPerformanceTest, verifyPerformanceTest } from "@/lib/registration/api";

/** Each action checks the right again: a server action is a public endpoint. */
async function run(fallback: string, work: () => Promise<string>): Promise<ActionResult> {
  try {
    await requirePermission("registrations.review", "admin");
    const message = await work();
    revalidatePath("/admin/player-registrations");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

export async function approveAction(id: number): Promise<ActionResult> {
  return run("Unable to approve.", async () => {
    await approveRegistration(id);
    return "Registration approved.";
  });
}

export async function requestChangesAction(id: number, note: string): Promise<ActionResult> {
  return run("Unable to ask for changes.", async () => {
    await requestRegistrationChanges(id, note.trim());
    return "The player has been asked for changes.";
  });
}

export async function rejectAction(id: number, reason: string): Promise<ActionResult> {
  return run("Unable to reject.", async () => {
    await rejectRegistration(id, reason.trim());
    return "Rejected, and the fee has been refunded in full.";
  });
}

export async function verifyPerformanceAction(testId: number, verify: boolean): Promise<ActionResult> {
  return run("Unable to update these results.", async () => {
    if (verify) await verifyPerformanceTest(testId);
    else await unverifyPerformanceTest(testId);
    return verify ? "Results verified." : "Results marked self-reported.";
  });
}

export async function retryRefundAction(id: number): Promise<ActionResult> {
  return run("Unable to retry the refund.", async () => {
    await retryRegistrationRefund(id);
    return "Refund requested again.";
  });
}

"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { inviteGuardian, removeGuardian, resendGuardian, type GuardianInvite } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

/** Each action checks the portal again: a server action is a public endpoint. */
async function run(fallback: string, work: () => Promise<string>): Promise<ActionResult> {
  try {
    await requirePortal("player");
    const message = await work();
    revalidatePath("/player/guardians");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

export async function inviteGuardianAction(invite: GuardianInvite): Promise<ActionResult> {
  return run("Unable to send the invitation.", async () => {
    await inviteGuardian({ ...invite, name: invite.name.trim(), email: invite.email.trim() });
    return "Invitation sent. The link works for 48 hours.";
  });
}

export async function resendGuardianAction(id: number): Promise<ActionResult> {
  return run("Unable to send it again.", async () => {
    await resendGuardian(id);
    return "Invitation sent again.";
  });
}

export async function removeGuardianAction(id: number): Promise<ActionResult> {
  return run("Unable to remove the guardian.", async () => {
    await removeGuardian(id);
    return "Guardian removed.";
  });
}

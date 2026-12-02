"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import {
  addAssignment,
  completeExport,
  decideEmployer,
  endAssignment,
  findAssignmentOptions,
  type AssignmentKind,
  type AssignmentOption,
  updateSafeguarding,
} from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";

/** Every action checks its permission again: a server action is a public endpoint. */
async function run(permission: string, path: string, fallback: string, message: string, work: () => Promise<unknown>): Promise<ActionResult> {
  try {
    await requirePermission(permission, "admin");
    await work();
    revalidatePath(path);
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

// Server actions have to be plain async functions, not arrows assigned to constants.
export async function decideEmployerAction(id: number, action: "verify" | "reject" | "suspend", reason?: string): Promise<ActionResult> {
  return run("employers.verify", "/admin/employers", "Unable to save the decision.", "Decision saved.", () => decideEmployer(id, action, reason));
}

export async function completeExportAction(id: number): Promise<ActionResult> {
  return run("data.requests.manage", "/admin/data-requests", "Unable to prepare the export.", "Export prepared.", () => completeExport(id));
}

export async function updateSafeguardingAction(id: number, status: string, resolution?: string): Promise<ActionResult> {
  return run("safeguarding.manage", "/admin/safeguarding", "Unable to update the report.", "Report updated.", () => updateSafeguarding(id, status, resolution));
}

export async function addAssignmentAction(input: { ppm_user_id: number; subject_type: string; subject_id: number }): Promise<ActionResult> {
  return run("ppm.assignments.manage", "/admin/ppm", "Unable to assign.", "Assigned.", () => addAssignment(input));
}

export async function endAssignmentAction(id: number): Promise<ActionResult> {
  return run("ppm.assignments.manage", "/admin/ppm", "Unable to end the assignment.", "Assignment ended.", () => endAssignment(id));
}

export async function findAssignmentOptionsAction(kind: AssignmentKind, query: string): Promise<
  { ok: true; options: AssignmentOption[] } | { ok: false; message: string }
> {
  await requirePermission("ppm.assignments.manage", "admin");
  try {
    return { ok: true, options: await findAssignmentOptions(kind, query.trim()) };
  } catch {
    return { ok: false, message: "Search is temporarily unavailable. Try again." };
  }
}

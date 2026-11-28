"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import {
  addAssignment,
  completeExport,
  decideEmployer,
  endAssignment,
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

export const decideEmployerAction = (id: number, action: "verify" | "reject" | "suspend", reason?: string) =>
  run("employers.verify", "/admin/employers", "Unable to save the decision.", "Decision saved.", () => decideEmployer(id, action, reason));

export const completeExportAction = (id: number) =>
  run("data.requests.manage", "/admin/data-requests", "Unable to prepare the export.", "Export prepared.", () => completeExport(id));

export const updateSafeguardingAction = (id: number, status: string, resolution?: string) =>
  run("safeguarding.manage", "/admin/safeguarding", "Unable to update the report.", "Report updated.", () => updateSafeguarding(id, status, resolution));

export const addAssignmentAction = (input: { ppm_user_id: number; subject_type: string; subject_id: number }) =>
  run("ppm.assignments.manage", "/admin/ppm", "Unable to assign.", "Assigned.", () => addAssignment(input));

export const endAssignmentAction = (id: number) =>
  run("ppm.assignments.manage", "/admin/ppm", "Unable to end the assignment.", "Assignment ended.", () => endAssignment(id));

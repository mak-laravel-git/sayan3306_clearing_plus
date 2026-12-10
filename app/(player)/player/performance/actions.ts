"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { requirePortal } from "@/lib/auth/dal";
import { deletePerformance, savePerformance, uploadPerformanceReport, type PerformanceSource } from "@/lib/registration/performance";

/** Each action checks the portal again: a server action is a public endpoint. */
async function run(fallback: string, work: () => Promise<string>): Promise<ActionResult> {
  try {
    await requirePortal("player");
    const message = await work();
    revalidatePath("/player/performance");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

export async function savePerformanceAction(category: string, body: { tested_on: string; source: PerformanceSource; metrics: Record<string, number> }): Promise<ActionResult> {
  return run("Unable to save these results.", async () => {
    await savePerformance(category, body);
    return "Results saved.";
  });
}

export async function uploadPerformanceReportAction(category: string, formData: FormData): Promise<ActionResult> {
  return run("Unable to upload the report.", async () => {
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) throw new Error("Choose a file.");
    await uploadPerformanceReport(category, file, file.name);
    return "Report added. It is private and clubs never see it.";
  });
}

export async function deletePerformanceAction(category: string): Promise<ActionResult> {
  return run("Unable to remove these results.", async () => {
    await deletePerformance(category);
    return "Results removed.";
  });
}

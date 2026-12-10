"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { saveCountrySetting } from "@/lib/admin/finance";
import { requirePermission } from "@/lib/auth/dal";

export async function saveCountryAction(country: string, body: { status: string; national_manager: string | null; target_percent: number | null }): Promise<ActionResult> {
  try {
    await requirePermission("registrations.review", "admin");
    await saveCountrySetting(country, body);
    revalidatePath("/admin/country-reports");

    return { ok: true, message: "Country saved." };
  } catch (error) {
    return toResult(error, "Unable to save the country.");
  }
}

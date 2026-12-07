"use server";

import { revalidatePath, updateTag } from "next/cache";

import { ApiError } from "@/lib/auth/api-error";
import { SessionExpiredError } from "@/lib/auth/session-expired";
import {
  saveGeneralSettings,
  savePaymentsSettings,
  saveSmtpSettings,
  testPaymentsConnection,
  type AdminSettings,
  type PaymentsInput,
  type SmtpEncryption,
} from "@/lib/settings/admin";

export type SettingsActionResult =
  | { ok: true; message: string; settings: AdminSettings }
  | { ok: false; message: string };

function toResult(error: unknown, fallback: string): SettingsActionResult {
  if (error instanceof SessionExpiredError) throw error;

  if (error instanceof ApiError) {
    return { ok: false, message: error.message || fallback };
  }

  return { ok: false, message: fallback };
}

function refresh() {
  revalidatePath("/", "layout");
  revalidatePath("/brand/[file]", "page");
  revalidatePath("/admin", "layout");
  revalidatePath("/admin/application", "layout");
}

export async function saveGeneralAction(input: {
  name: string;
  short_name: string;
  tagline: string | null;
  logo_display_mode: import("@/lib/settings/public").LogoDisplayMode;
  registration_enabled: boolean;
  api_docs_enabled: boolean;
  api_docs_admin_enabled: boolean;
  logo_url: string | null;
  favicon_url: string | null;
  audit_retention_days: number;
}): Promise<SettingsActionResult> {
  try {
    const settings = await saveGeneralSettings(input);
    updateTag("seo");
    refresh();
    return { ok: true, message: "General settings saved.", settings };
  } catch (error) {
    return toResult(error, "Unable to save general settings.");
  }
}

export async function saveSmtpAction(input: {
  enabled: boolean;
  host: string;
  port: number;
  encryption: SmtpEncryption;
  username: string;
  password: string;
  from_address: string;
  from_name: string;
}): Promise<SettingsActionResult> {
  try {
    const settings = await saveSmtpSettings(input);
    revalidatePath("/admin/application", "layout");
    return { ok: true, message: "Mail settings saved.", settings };
  } catch (error) {
    return toResult(error, "Unable to save mail settings.");
  }
}

export async function savePaymentsAction(input: PaymentsInput): Promise<SettingsActionResult> {
  try {
    const settings = await savePaymentsSettings(input);
    revalidatePath("/admin/application", "layout");
    return { ok: true, message: "Payment settings saved.", settings };
  } catch (error) {
    if (error instanceof ApiError) {
      const errors = (error.body as { errors?: Record<string, string[]> } | undefined)?.errors;
      const first = errors ? Object.values(errors)[0]?.[0] : undefined;
      if (first) return { ok: false, message: first };
    }
    return toResult(error, "Unable to save payment settings.");
  }
}

export async function testPaymentsAction(): Promise<{ ok: boolean; message: string }> {
  try {
    const result = await testPaymentsConnection();
    return { ok: true, message: `Connected to Stripe in ${result.mode} mode.` };
  } catch (error) {
    if (error instanceof SessionExpiredError) throw error;
    return { ok: false, message: error instanceof ApiError ? error.message : "Could not reach Stripe." };
  }
}

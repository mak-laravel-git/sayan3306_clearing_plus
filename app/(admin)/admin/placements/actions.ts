"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { requirePermission } from "@/lib/auth/dal";
import {
  calculatePlacementFee,
  createExtension,
  createPlacement,
  lookupPlacementParty,
  quotePlacement,
  type LookupResult,
  receiveInvoicePayment,
  saveClubPaymentTerms,
  savePaymentTerms,
  voidInvoice,
} from "@/lib/admin/placements";

/** Each action checks the right again: a server action is a public endpoint. */
async function run(fallback: string, work: () => Promise<string>): Promise<ActionResult> {
  try {
    await requirePermission("placements.manage", "admin");
    const message = await work();
    revalidatePath("/admin/placements");
    revalidatePath("/admin/invoices");
    return { ok: true, message };
  } catch (error) {
    return toResult(error, fallback);
  }
}

export async function calculateFeeAction(contractValue: number, kind: "placement" | "extension"): Promise<{ ok: true; fee: string; rule: string } | { ok: false; message: string }> {
  try {
    await requirePermission("placements.manage", "admin");
    const result = await calculatePlacementFee(contractValue, kind);
    return { ok: true, fee: result.fee, rule: result.rule };
  } catch (error) {
    const failed = toResult(error, "Unable to work out the fee.");
    return { ok: false, message: failed.message };
  }
}

export async function createPlacementAction(body: FormData): Promise<ActionResult> {
  return run("Unable to save the placement.", async () => {
    await createPlacement(body);
    return "Placement saved and invoiced.";
  });
}

export async function lookupPartyAction(type: "player" | "club", q: string): Promise<LookupResult[]> {
  try {
    await requirePermission("placements.manage", "admin");
    return q.trim().length < 2 ? [] : await lookupPlacementParty(type, q.trim());
  } catch {
    return [];
  }
}

export async function quotePlacementAction(query: Record<string, string>): Promise<{ ok: true; total: string; fee: string; rule: string } | { ok: false; message: string }> {
  try {
    await requirePermission("placements.manage", "admin");
    const result = await quotePlacement(query);
    return { ok: true, total: result.contract_value, fee: result.fee, rule: result.rule };
  } catch (error) {
    return { ok: false, message: toResult(error, "Unable to work out the fee.").message };
  }
}

export async function createExtensionAction(id: number, body: Record<string, unknown>): Promise<ActionResult> {
  return run("Unable to save the extension.", async () => {
    await createExtension(id, body);
    return "Extension saved and invoiced.";
  });
}

export async function receivePaymentAction(invoiceId: number, amount: number, reference: string | null): Promise<ActionResult> {
  return run("Unable to record the payment.", async () => {
    await receiveInvoicePayment(invoiceId, amount, reference);
    return "Payment recorded.";
  });
}

export async function voidInvoiceAction(invoiceId: number): Promise<ActionResult> {
  return run("Unable to cancel the invoice.", async () => {
    await voidInvoice(invoiceId);
    return "Invoice cancelled.";
  });
}

export async function savePaymentTermsAction(days: number): Promise<ActionResult> {
  return run("Unable to save the payment terms.", async () => {
    await savePaymentTerms(days);
    return "Payment terms saved.";
  });
}

export async function saveClubTermsAction(clubId: number, days: number | null): Promise<ActionResult> {
  return run("Unable to save the club's payment terms.", async () => {
    await saveClubPaymentTerms(clubId, days);
    return days === null ? "This club now follows the platform terms." : "Club payment terms saved.";
  });
}

import "server-only";

import { authedRequest } from "@/lib/auth/api";

/**
 * Placements and their invoices. The fee is always worked out by the API from the TOTAL contract value:
 * the greater of £3,000 or 10%. An extension is 10% of its own value, with no minimum.
 */

export type InvoiceRow = {
  id: number;
  number: string;
  amount: string;
  paid: string;
  status: "issued" | "part_paid" | "paid" | "overdue" | "void" | string;
  terms_days: number;
  issued_at: string | null;
  due_at: string | null;
  paid_at: string | null;
};

export type PlacementRow = {
  id: number;
  kind: "placement" | "extension";
  extends: number | null;
  player: { id: number; name: string | null };
  club: { id: number; name: string | null };
  contract_value: string;
  fee_minor: number;
  fee: string;
  fee_rule: string;
  contract_start: string | null;
  contract_end: string | null;
  invoices: InvoiceRow[];
};

export const getPlacements = async () => (await authedRequest<{ placements: PlacementRow[] }>("get", "/admin/placements?per_page=100")).placements;
export const getPaymentTerms = async () => (await authedRequest<{ default_days: number }>("get", "/admin/payment-terms")).default_days;

export const calculatePlacementFee = (contractValue: number, kind: "placement" | "extension") =>
  authedRequest<{ contract_value: string; fee: string; fee_minor: number; rule: string }>("get", `/admin/placement-fees/calculate?contract_value=${contractValue}&kind=${kind}`);

export const createPlacement = (body: Record<string, unknown>) => authedRequest<unknown>("post", "/admin/placements", body);
export const createExtension = (id: number, body: Record<string, unknown>) => authedRequest<unknown>("post", `/admin/placements/${id}/extensions`, body);
export const receiveInvoicePayment = (id: number, amount: number, reference: string | null) => authedRequest<unknown>("post", `/admin/invoices/${id}/payments`, { amount, reference });
export const voidInvoice = (id: number) => authedRequest<unknown>("post", `/admin/invoices/${id}/void`);
export const savePaymentTerms = (days: number) => authedRequest<unknown>("put", "/admin/payment-terms", { default_days: days });
export const saveClubPaymentTerms = (clubId: number, days: number | null) => authedRequest<unknown>("put", `/admin/clubs/${clubId}/payment-terms`, { payment_terms_days: days });

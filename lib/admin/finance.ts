import "server-only";

import { authedRequest } from "@/lib/auth/api";

export type PaymentLine = {
  id: string;
  kind: string;
  payer: string;
  player: string | null;
  country: string | null;
  method: string;
  reference: string | null;
  status: "paid" | "pending" | "failed" | "cancelled" | "refunded";
  amount_minor: number;
  amount: string;
  at: string | null;
};

export type PaymentsData = {
  payments: PaymentLine[];
  stats: { received_month_minor: number; payments_month: number; pending: number; failed: number; refunded_minor: number };
};

export type RevenueData = {
  trend: { month: string; registration_minor: number; renewal_minor: number; placement_minor: number; total_minor: number }[];
  mix: { label: string; value_minor: number }[];
  total_12_months_minor: number;
  this_month_minor: number;
};

export const getPayments = () => authedRequest<PaymentsData>("get", "/admin/finance/payments");
export const getRevenue = () => authedRequest<RevenueData>("get", "/admin/finance/revenue");

/** £1,234.50 from pence. */
export function gbp(minor: number): string {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: minor % 100 === 0 ? 0 : 2 }).format(minor / 100);
}

export type CountryReportRow = { country: string; light: "green" | "amber" | "blue" | "grey"; status: string; national_manager: string | null; target_percent: number | null; clubs: number; active_clubs: number; activation_percent: number; players: number; revenue_minor: number; revenue: string };

export const getCountryReports = (period = "all") =>
  authedRequest<{ rows: CountryReportRow[]; totals: { countries: number; players: number; active_clubs: number; revenue: string } }>("get", `/admin/country-reports?period=${encodeURIComponent(period)}`);

export const saveCountrySetting = (country: string, body: { status: string; national_manager: string | null; target_percent: number | null }) =>
  authedRequest<unknown>("put", `/admin/country-reports/${encodeURIComponent(country)}`, body);

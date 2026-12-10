import "server-only";

import { authedRequest } from "@/lib/auth/api";

export type InterestRow = { id: number; name: string; email: string; role: string; country: string; status: "new" | "contacted" | "converted"; submitted_at: string };

export const getInterest = () => authedRequest<{ rows: InterestRow[]; counts: Record<string, number>; total: number }>("get", "/admin/interest?per_page=200");
export const setInterestStatus = (id: number, status: InterestRow["status"]) => authedRequest<unknown>("patch", `/admin/interest/${id}`, { status });

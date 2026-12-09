import "server-only";

import { authedRequest } from "@/lib/auth/api";

/**
 * Academy performance testing: eight optional categories. The API owns the ranges and decides
 * whether a result is Self-reported or Verified; these calls only send what the person typed.
 */

export type PerformanceMetric = { key: string; label: string; unit: string; min: number; max: number };

export type PerformanceCategory = { key: string; label: string; sensitive: boolean; metrics: PerformanceMetric[] };

export type PerformanceSource = "academy" | "independent" | "self_recorded";

export type PerformanceTest = {
  id: number;
  category: string;
  /** Month and year, `YYYY-MM`. */
  tested_on: string;
  source: PerformanceSource;
  metrics: Record<string, number>;
  verification: "self_reported" | "verified";
  verification_label: string;
  has_report: boolean;
  report_name: string | null;
};

export type PerformanceOverview = { tests: PerformanceTest[]; categories: PerformanceCategory[]; sources: PerformanceSource[] };

export const getPerformance = () => authedRequest<PerformanceOverview>("get", "/player/performance");

export const savePerformance = (category: string, body: { tested_on: string; source: PerformanceSource; metrics: Record<string, number> }) =>
  authedRequest<PerformanceOverview>("put", `/player/performance/${category}`, body);

export const uploadPerformanceReport = (category: string, file: Blob, name: string) => {
  const body = new FormData();
  body.append("file", file, name);
  return authedRequest<PerformanceOverview>("post", `/player/performance/${category}/report`, body);
};

export const deletePerformance = (category: string) => authedRequest<PerformanceOverview>("delete", `/player/performance/${category}`);

import "server-only";

import type { SafeguardingCategory, SafeguardingStatus } from "@/lib/account/safeguarding";
import { authedRequest } from "@/lib/auth/api";

/**
 * Everything a player, a guardian and the platform team do about guardians,
 * private papers, data requests and safeguarding. No id of a person is ever
 * taken from the page: the API reads who is asking from the token.
 */

export type GuardianLinkRow = {
  id: number;
  email: string;
  status: "invited" | "accepted" | "declined" | "expired" | "revoked";
  invited_at: string;
  expires_at: string | null;
  consent_given: boolean;
};

export type GuardiansOverview = { is_minor: boolean; visible: boolean; guardians: GuardianLinkRow[] };

export const getGuardians = () => authedRequest<GuardiansOverview>("get", "/player/guardians");
export const inviteGuardian = (email: string) => authedRequest<unknown>("post", "/player/guardians", { email });
export const resendGuardian = (id: number) => authedRequest<unknown>("post", `/player/guardians/${id}/resend`);
export const removeGuardian = (id: number) => authedRequest<unknown>("delete", `/player/guardians/${id}`);

export type GuardedPlayer = { id: number; name: string; consent_given: boolean; visible: boolean; linked_at: string };

export const getGuardedPlayers = async () => (await authedRequest<{ players: GuardedPlayer[] }>("get", "/guardian/players")).players;
export const withdrawConsent = (playerId: number) => authedRequest<unknown>("post", `/guardian/players/${playerId}/consent/withdraw`);
export const grantConsent = (playerId: number) => authedRequest<unknown>("post", `/guardian/players/${playerId}/consent/grant`);

export type DocumentRow = {
  id: number;
  type: "id" | "release_letter" | "academy_history";
  name: string;
  mime: string;
  size: number;
  status: "pending_scan" | "clean" | "rejected";
  uploaded_at: string;
  keep_until: string;
};

export type DocumentList = {
  documents: DocumentRow[];
  /** True while the papers must stay as they are (under review or approved). */
  locked: boolean;
  lock_reason: string | null;
  max_kilobytes: number;
  max_academy_files: number;
  retention_days: number;
};

export const getDocuments = async () => authedRequest<DocumentList>("get", "/player/documents");
export const uploadDocument = (form: FormData) => authedRequest<unknown>("post", "/player/documents", form);
export const deleteDocument = (id: number) => authedRequest<unknown>("delete", `/player/documents/${id}`);
export const documentLink = async (id: number) => (await authedRequest<{ url: string }>("post", `/documents/${id}/link`)).url;

export type DataRequestRow = {
  id: number;
  type: "export" | "deletion";
  status: "pending" | "completed" | "cancelled";
  due_at: string;
  erased_on: string | null;
  export_ready: boolean;
};

export const getDataRequests = async () => (await authedRequest<{ requests: DataRequestRow[] }>("get", "/me/data-requests")).requests;
export const createDataRequest = (type: "export" | "deletion", currentPassword: string) =>
  authedRequest<unknown>("post", "/me/data-requests", { type, current_password: currentPassword });
export const cancelDataRequest = (id: number) => authedRequest<null>("delete", `/me/data-requests/${id}`);
export const exportLink = async (id: number) => (await authedRequest<{ url: string }>("post", `/me/data-requests/${id}/link`)).url;

export type OwnSafeguardingReport = {
  id: number;
  category: SafeguardingCategory;
  summary: string;
  status: SafeguardingStatus;
  created_at: string;
};

export const getOwnSafeguardingReports = async () =>
  (await authedRequest<{ reports: OwnSafeguardingReport[] }>("get", "/safeguarding-reports")).reports;

export const reportConcern = (summary: string, category?: string) =>
  authedRequest<unknown>("post", "/safeguarding-reports", { summary, ...(category ? { category } : {}) });

export type Meta = { current_page: number; per_page: number; total: number; last_page: number };

export type AdminGuardianLink = {
  id: number;
  status: string;
  player: { id: number; name: string; email: string };
  guardian_email: string;
  guardian_verified: boolean;
  invited_at: string;
  accepted_at: string | null;
  expires_at: string;
};

export const adminGuardianLinks = async (status?: string) =>
  (await authedRequest<{ links: AdminGuardianLink[] }>("get", `/admin/guardian-links${status ? `?status=${status}` : ""}`)).links;

export type AdminEmployer = {
  id: number;
  name: string;
  company_number: string;
  country: string;
  status: "pending" | "verified" | "rejected" | "suspended";
  reject_reason: string | null;
  people: { name: string; email: string; is_owner: boolean }[];
  created_at: string;
};

export const adminEmployers = async (status?: string) =>
  (await authedRequest<{ organizations: AdminEmployer[] }>("get", `/admin/employer-organizations${status ? `?status=${status}` : ""}`)).organizations;
export const decideEmployer = (id: number, action: "verify" | "reject" | "suspend", reason?: string) =>
  authedRequest<unknown>("post", `/admin/employer-organizations/${id}/${action}`, reason ? { reason } : undefined);

export type AdminDataRequest = {
  id: number;
  type: "export" | "deletion";
  status: string;
  person: { id: number; name: string; email: string };
  due_at: string;
  grace_until: string | null;
};

export const adminDataRequests = async () => (await authedRequest<{ requests: AdminDataRequest[] }>("get", "/admin/data-requests?status=pending")).requests;
export const completeExport = (id: number) => authedRequest<unknown>("post", `/admin/data-requests/${id}/complete`);

export type AdminSafeguarding = {
  category?: SafeguardingCategory;
  id: number;
  status: "open" | "in_review" | "closed";
  summary: string;
  reporter: { id: number; name: string; email: string } | null;
  subject: { id: number; name: string; email: string } | null;
  resolution: string | null;
  created_at: string;
};

export const adminSafeguarding = async (category?: SafeguardingCategory) =>
  (await authedRequest<{ reports: AdminSafeguarding[] }>("get", `/admin/safeguarding-reports${category ? `?category=${category}` : ""}`)).reports;
export const updateSafeguarding = (id: number, status: string, resolution?: string) =>
  authedRequest<unknown>("put", `/admin/safeguarding-reports/${id}`, { status, resolution });

export type PpmAssignmentRow = { id: number; ppm: { id: number; name: string; email: string }; subject_type: "player" | "club"; subject_id: number; subject_name: string | null; created_at: string };

export type AssignmentOption = { id: number; name: string; detail: string };
export type AssignmentKind = "ppm" | "player" | "club";

export async function findAssignmentOptions(kind: AssignmentKind, q: string): Promise<AssignmentOption[]> {
  const query = new URLSearchParams({ kind, q });
  return (await authedRequest<{ options: AssignmentOption[] }>("get", `/admin/ppm-assignments/options?${query}`)).options;
}

export const adminAssignments = async () => (await authedRequest<{ assignments: PpmAssignmentRow[] }>("get", "/admin/ppm-assignments")).assignments;
export const addAssignment = (input: { ppm_user_id: number; subject_type: string; subject_id: number }) => authedRequest<unknown>("post", "/admin/ppm-assignments", input);
export const endAssignment = (id: number) => authedRequest<null>("delete", `/admin/ppm-assignments/${id}`);

export const ppmAssignments = () =>
  authedRequest<{ players: { id: number; name: string }[]; clubs: { code: string; name: string }[] }>("get", "/ppm/assignments");

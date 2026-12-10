import "server-only";

import type { SafeguardingCategory, SafeguardingStatus } from "@/lib/account/safeguarding";
import { authedRequest } from "@/lib/auth/api";

/**
 * Everything a player, a guardian and the platform team do about guardians,
 * private papers, data requests and safeguarding. No id of a person is ever
 * taken from the page: the API reads who is asking from the token.
 */

export type GuardianVerification = "unverified" | "pending_review" | "verified" | "changes_requested" | "rejected" | "revoked";

export type GuardianLinkRow = {
  id: number;
  email: string;
  name: string | null;
  relationship: string | null;
  status: "invited" | "accepted" | "declined" | "expired" | "revoked";
  /** Staff verification of an accepted guardian; null while only invited. */
  verification: GuardianVerification | null;
  verification_label: string | null;
  invited_at: string;
  expires_at: string | null;
  consent_given: boolean;
};

export type GuardiansOverview = { is_minor: boolean; visible: boolean; guardians: GuardianLinkRow[] };

export const getGuardians = () => authedRequest<GuardiansOverview>("get", "/player/guardians");
export type GuardianInvite = { name: string; email: string; relationship: string; relationship_other?: string };
export const inviteGuardian = (invite: GuardianInvite) => authedRequest<unknown>("post", "/player/guardians", invite);
export const resendGuardian = (id: number) => authedRequest<unknown>("post", `/player/guardians/${id}/resend`);
export const removeGuardian = (id: number) => authedRequest<unknown>("delete", `/player/guardians/${id}`);

export type GuardedPlayer = { id: number; name: string; consent_given: boolean; visible: boolean; linked_at: string };

export const getGuardedPlayers = async () => (await authedRequest<{ players: GuardedPlayer[] }>("get", "/guardian/players")).players;
export const withdrawConsent = (playerId: number) => authedRequest<unknown>("post", `/guardian/players/${playerId}/consent/withdraw`);
export const grantConsent = (playerId: number) => authedRequest<unknown>("post", `/guardian/players/${playerId}/consent/grant`);

export type GuardianStepKey = "email" | "details" | "id" | "relationship_proof" | "address_proof";

export type GuardianSetup = {
  status: GuardianVerification;
  status_label: string;
  editable: boolean;
  verified: boolean;
  trust_level: "basic" | "strong";
  decision_reason: string | null;
  submitted_at: string | null;
  decided_at: string | null;
  steps: Record<GuardianStepKey, { done: boolean; required: boolean }>;
  missing: GuardianStepKey[];
  can_submit: boolean;
  details: {
    name: string;
    email: string;
    email_verified: boolean;
    relationship: string | null;
    relationship_other: string | null;
    phone: string | null;
    date_of_birth: string | null;
    address: string | null;
  };
  relationships: { value: string; label: string }[];
  document_types: { required: string[]; optional: string[] };
};

export type GuardianProfileInput = {
  name: string;
  relationship: string;
  relationship_other?: string;
  phone: string;
  date_of_birth: string;
  address?: string;
};

export const getGuardianSetup = () => authedRequest<GuardianSetup>("get", "/guardian/setup");
export const saveGuardianProfile = (input: GuardianProfileInput) => authedRequest<GuardianSetup>("put", "/guardian/profile", input);
export const submitGuardianVerification = () => authedRequest<GuardianSetup>("post", "/guardian/submit");

export type GuardianDocumentRow = Omit<DocumentRow, "type"> & { type: "guardian_id" | "relationship_proof" | "address_proof" };
export type GuardianDocumentList = { documents: GuardianDocumentRow[]; locked: boolean; max_kilobytes: number; retention_days: number };

export const getGuardianDocuments = () => authedRequest<GuardianDocumentList>("get", "/guardian/documents");
export const uploadGuardianDocument = (form: FormData) => authedRequest<unknown>("post", "/guardian/documents", form);
export const deleteGuardianDocument = (id: number) => authedRequest<unknown>("delete", `/guardian/documents/${id}`);

export type GuardianProgress = {
  player: { id: number; name: string; is_minor: boolean };
  registration: {
    status: string;
    status_label: string;
    live: boolean;
    steps: Record<string, { done: boolean; applies: boolean }>;
    releasing_club: { name: string | null; country: string | null; release_date: string | null };
    fee: { amount: string; reason_label: string | null } | null;
    payment: { status: string; paid_at: string | null; refunded_at: string | null; refund_reason: string | null } | null;
    submitted_at: string | null;
    decided_at: string | null;
    decision_reason: string | null;
    expires_at: string | null;
    refund_policy: string;
  };
  consent: { given: boolean; history: { granted_at: string; withdrawn_at: string | null; terms_version: string; scope: string }[] };
};

export type GuardianRegistration = {
  player: { id: number; name: string };
  registration: {
    status: string;
    status_label: string;
    live: boolean;
    fee: { amount: string; reason_label: string | null } | null;
    steps: Record<string, { done: boolean; applies: boolean }>;
    payment: import("@/lib/registration/api").PaymentView | null;
    renewal: { can_renew: boolean; invited_at: string | null; renewed_at: string | null; automatic: false };
    expires_at: string | null;
    refund_policy: string;
  };
};

export const getGuardianRegistration = (playerId: number) =>
  authedRequest<GuardianRegistration>("get", `/guardian/players/${playerId}/registration`);

/** `checkout_url` is the Stripe page to send the guardian to. The amount is never sent. */
export const payForPlayer = (playerId: number) =>
  authedRequest<GuardianRegistration & { checkout_url: string | null }>("post", `/guardian/players/${playerId}/registration/payment`);

export const renewForPlayer = (playerId: number) =>
  authedRequest<GuardianRegistration & { checkout_url: string | null }>("post", `/guardian/players/${playerId}/registration/renewal`);

export const getGuardianProgress = (playerId: number) => authedRequest<GuardianProgress>("get", `/guardian/players/${playerId}/progress`);

export type DocumentRow = {
  id: number;
  type: "id" | "release_evidence" | "academy_history";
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
  max_release_evidence_files: number;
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

export const reportConcern = (summary: string, category?: string, files: File[] = []) => {
  if (files.length === 0) return authedRequest<unknown>("post", "/safeguarding-reports", { summary, ...(category ? { category } : {}) });

  const body = new FormData();
  body.set("summary", summary);
  if (category) body.set("category", category);
  files.forEach((file) => body.append("attachments[]", file, file.name));

  return authedRequest<unknown>("post", "/safeguarding-reports", body);
};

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

export type AdminGuardianSummary = {
  id: number;
  status: GuardianVerification;
  status_label: string;
  trust_level: "basic" | "strong";
  name: string;
  email: string;
  relationship: string | null;
  submitted_at: string | null;
  decided_at: string | null;
  players: string[];
};

export type AdminGuardianDetail = AdminGuardianSummary & {
  decision_reason: string | null;
  details: {
    phone: string | null;
    date_of_birth: string | null;
    address: string | null;
    email_verified: boolean;
    relationship: string | null;
    relationship_other: string | null;
  };
  steps: Record<GuardianStepKey, { done: boolean; required: boolean }>;
  documents: { id: number; type: string; name: string; status: string; uploaded_at: string }[];
  links: { player: { id: number; name: string; date_of_birth: string | null }; named_by_player: string | null; relationship_by_player: string | null; accepted_at: string | null }[];
};

export const adminGuardians = async (status?: string) =>
  (await authedRequest<{ guardians: AdminGuardianSummary[] }>("get", `/admin/guardians${status ? `?status=${status}&per_page=100` : "?per_page=100"}`)).guardians;
export const adminGuardian = (id: number) => authedRequest<AdminGuardianDetail>("get", `/admin/guardians/${id}`);
export const decideGuardian = (id: number, action: "approve" | "request-changes" | "reject" | "revoke", reason?: string) =>
  authedRequest<AdminGuardianDetail>("post", `/admin/guardians/${id}/${action}`, reason ? { reason } : undefined);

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
  attachments?: { id: number; name: string; size_bytes: number }[];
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

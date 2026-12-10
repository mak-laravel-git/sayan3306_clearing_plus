import "server-only";

import { authedRequest } from "@/lib/auth/api";
import type { RegistrationStatus, User } from "@/types/auth";

/**
 * A player's registration. The API owns every status, step and amount; these
 * calls only send what the person typed. No id of a person is ever taken from
 * the page: the API reads who is asking from the token.
 */

export type StepKey = "profile" | "club" | "documents" | "photo" | "guardian" | "payment";

export type CareerEntry = {
  club: string;
  category?: string | null;
  age_group?: string | null;
  positions?: string[] | null;
  current?: boolean | null;
  from_year?: number | null;
  to_year?: number | null;
};

export type PlayerProfileData = {
  nationality: string | null;
  main_position: string | null;
  secondary_position: string | null;
  preferred_foot: "left" | "right" | "both" | null;
  height_cm: number | null;
  playing_style: string | null;
  availability: string | null;
  career_history: CareerEntry[] | null;
  honours: string | null;
  representative_football: string | null;
  performance_notes: string | null;
  nominated_grassroots_club: string | null;
  grassroots_country: string | null;
  grassroots_town_city: string | null;
  grassroots_postcode: string | null;
  grassroots_contact_name: string | null;
  grassroots_contact_email: string | null;
};

export type PaymentView = {
  status: "pending" | "paid" | "failed" | "cancelled" | "refunded";
  kind: "registration" | "renewal";
  paid_at: string | null;
  /** The guardian's name when a guardian paid for the player. */
  paid_by: string | null;
  paid_by_guardian: boolean;
  refunded_at: string | null;
  refund_reason: string | null;
  refund_status: "pending" | "succeeded" | "failed" | null;
  failure_reason: string | null;
  /** The payer opened the payment page; the confirmation from the bank has not arrived yet. */
  awaiting_confirmation: boolean;
  checkout_url: string | null;
};

export type RegistrationView = {
  status: RegistrationStatus;
  status_label: string;
  live: boolean;
  editable: boolean;
  current_step: string;
  next_step: StepKey | null;
  is_minor: boolean;
  steps: Record<StepKey, { done: boolean; applies: boolean }> & {
    /** `done` means an invitation was sent (that is what lets the player pay); consent is separate. */
    guardian: { done: boolean; applies: boolean; invited: boolean; accepted: boolean; verified: boolean; consent_given: boolean };
  };
  releasing_club: {
    club_id: number | null;
    name: string | null;
    country: string | null;
    in_uk: boolean | null;
    release_date: string | null;
    release_method: string | null;
    release_method_label: string | null;
    told_by: string | null;
    evidence_count: number;
    /** No written proof: the review will check the release. */
    no_proof: boolean;
  };
  release_methods: { value: string; label: string }[];
  can_withdraw: boolean;
  refund_window_days: number;
  refund_requested_at: string | null;
  fee: { amount_minor: number; amount: string; currency: string; reason: string; reason_label: string } | null;
  payment: PaymentView | null;
  renewal: { can_renew: boolean; invited_at: string | null; renewed_at: string | null; automatic: false; recheck_required: boolean };
  submitted_at: string | null;
  decided_at: string | null;
  decision_reason: string | null;
  expires_at: string | null;
  job_plus_interest: boolean | null;
  /** The private registration photo, apart from the profile picture. */
  photo: { uploaded: boolean; avatar_differs: boolean };
  profile: PlayerProfileData | null;
  refund_policy: string;
};

export const getRegistration = () => authedRequest<RegistrationView>("get", "/player/registration");

export const saveRegistrationProfile = (body: Record<string, unknown>) =>
  authedRequest<RegistrationView>("put", "/player/registration/profile", body);

export const saveReleasingClub = (body: Record<string, unknown>) =>
  authedRequest<RegistrationView>("put", "/player/registration/releasing-club", body);

export const saveJobPlusInterest = (interested: boolean) =>
  authedRequest<RegistrationView>("put", "/player/registration/job-plus", { interested });

/** Starts the payment. `checkout_url` is the Stripe page to send the payer to (null when it was paid at once). */
export const payRegistration = () =>
  authedRequest<RegistrationView & { checkout_url: string | null }>("post", "/player/registration/payment");

export const renewRegistration = (body: { confirm_details: boolean; confirm_no_contract: boolean; details_changed?: boolean }) =>
  authedRequest<RegistrationView & { checkout_url: string | null }>("post", "/player/registration/renewal", body);

/** Back from the payment page without paying: the open page is closed and shown as cancelled. */
export const abandonPayment = () => authedRequest<RegistrationView>("post", "/player/registration/payment/abandon");

/** Within 30 days of paying and before approval: withdraw and get the whole fee back. */
export const withdrawRegistration = () => authedRequest<RegistrationView>("post", "/player/registration/withdraw");

export type PaymentRow = {
  id: number;
  reference: string;
  description: string;
  amount_minor: number;
  amount: string;
  status: "pending" | "paid" | "failed" | "cancelled" | "refunded";
  kind: "registration" | "renewal";
  paid_by: string | null;
  date: string | null;
  refunded_at: string | null;
  refund_status: "pending" | "succeeded" | "failed" | null;
  cancel_reason: string | null;
};

export const getRegistrationPayments = async () =>
  (await authedRequest<{ payments: PaymentRow[] }>("get", "/player/registration/payments")).payments;

export const resubmitRegistration = () => authedRequest<RegistrationView>("post", "/player/registration/resubmit");

export type AdminRegistrationRow = {
  id: number;
  status: RegistrationStatus;
  status_label: string;
  player: { id: number; name: string; email: string };
  country?: string | null;
  releasing_club: string | null;
  fee: string | null;
  payment_status: string | null;
  refund_status: "pending" | "succeeded" | "failed" | null;
  paid_by_guardian: boolean;
  is_minor: boolean;
  /** Under 18 and no guardian has given consent yet. */
  consent_pending: boolean;
  recheck_required: boolean;
  release_method: string | null;
  submitted_at: string | null;
  decided_at: string | null;
  decision_reason: string | null;
};

export const getAdminRegistrations = async (status?: string) =>
  (await authedRequest<{ registrations: AdminRegistrationRow[] }>("get", `/admin/player-registrations${status ? `?status=${status}` : ""}`)).registrations;

export type AdminRegistrationDetail = RegistrationView & {
  id: number;
  player: { id: number; name: string; email: string; date_of_birth: string | null };
  /** Under 18 and no guardian has given consent yet: approving is blocked. */
  consent_pending: boolean;
  can_approve: boolean;
  documents: { id: number; type: "id" | "release_evidence" | "academy_history"; name: string; size: number; status: "pending_scan" | "clean" | "rejected"; uploaded_at: string; retention_until: string | null }[];
  document_access_log: { document_id: number; action: string; created_at: string; actor: string | null; type: string }[];
  guardians: { id: number; status: string; name: string | null; email: string; invited_at: string | null; accepted_at: string | null; expires_at: string | null }[];
  payments: { id: number; kind: string; status: string; amount: string; payer: string | null; paid_at: string | null; created_at: string; failure_reason: string | null; cancel_reason: string | null; refund_status: string | null; refunded_at: string | null }[];
  player_profile: {
    age: number | null;
    nationality: string | null;
    main_position: string | null;
    secondary_position: string | null;
    preferred_foot: string | null;
    height_cm: number | null;
    playing_style: string | null;
    availability: string | null;
    career_history: Record<string, string | number | null>[];
    honours: string | null;
    representative_football: string | null;
    has_photo: boolean;
  } | null;
  grassroots: { name: string; country: string | null; town_city: string | null; postcode: string | null; contact_name: string | null; contact_email: string | null; club_id: number | null } | null;
  performance: {
    id: number;
    category: string;
    tested_on: string;
    source: string;
    metrics: Record<string, number>;
    verification: "self_reported" | "verified";
    verification_label: string;
    has_report: boolean;
    report_name: string | null;
    report_document_id?: number | null;
  }[];
};

export const getAdminRegistration = (id: number) => authedRequest<AdminRegistrationDetail>("get", `/admin/player-registrations/${id}`);

export const verifyPerformanceTest = (id: number) => authedRequest<unknown>("post", `/admin/player-performance-tests/${id}/verify`);
export const unverifyPerformanceTest = (id: number) => authedRequest<unknown>("post", `/admin/player-performance-tests/${id}/unverify`);

export const approveRegistration = (id: number) => authedRequest<AdminRegistrationRow>("post", `/admin/player-registrations/${id}/approve`);
export const requestRegistrationChanges = (id: number, note: string) =>
  authedRequest<AdminRegistrationRow>("post", `/admin/player-registrations/${id}/request-changes`, { note });
export const rejectRegistration = (id: number, reason: string) =>
  authedRequest<AdminRegistrationRow>("post", `/admin/player-registrations/${id}/reject`, { reason });

export const retryRegistrationRefund = (id: number) => authedRequest<AdminRegistrationRow>("post", `/admin/player-registrations/${id}/retry-refund`);

export const uploadRegistrationPhoto = (file: Blob, filename = "photo.png") => {
  const body = new FormData();
  body.append("photo", file, filename);
  return authedRequest<RegistrationView>("post", "/player/registration/photo", body);
};

export const deleteRegistrationPhoto = () => authedRequest<RegistrationView>("delete", "/player/registration/photo");

export const copyRegistrationPhotoToAvatar = () => authedRequest<{ user: User }>("post", "/player/registration/photo/use-as-avatar");

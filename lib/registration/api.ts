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
};

export type PaymentView = {
  status: "pending" | "paid" | "failed" | "refunded";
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
  steps: Record<StepKey, { done: boolean; applies: boolean }>;
  releasing_club: {
    club_id: number | null;
    name: string | null;
    country: string | null;
    in_uk: boolean | null;
    release_date: string | null;
  };
  fee: { amount_minor: number; amount: string; currency: string; reason: string; reason_label: string } | null;
  payment: PaymentView | null;
  renewal: { can_renew: boolean; invited_at: string | null; renewed_at: string | null; automatic: false };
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

export const renewRegistration = () =>
  authedRequest<RegistrationView & { checkout_url: string | null }>("post", "/player/registration/renewal");

export type PaymentRow = {
  id: number;
  reference: string;
  description: string;
  amount_minor: number;
  amount: string;
  status: "pending" | "paid" | "failed" | "refunded";
  kind: "registration" | "renewal";
  paid_by: string | null;
  date: string | null;
  refunded_at: string | null;
  refund_status: "pending" | "succeeded" | "failed" | null;
};

export const getRegistrationPayments = async () =>
  (await authedRequest<{ payments: PaymentRow[] }>("get", "/player/registration/payments")).payments;

export const resubmitRegistration = () => authedRequest<RegistrationView>("post", "/player/registration/resubmit");

export type AdminRegistrationRow = {
  id: number;
  status: RegistrationStatus;
  status_label: string;
  player: { id: number; name: string; email: string };
  releasing_club: string | null;
  fee: string | null;
  payment_status: string | null;
  refund_status: "pending" | "succeeded" | "failed" | null;
  paid_by_guardian: boolean;
  submitted_at: string | null;
  decided_at: string | null;
  decision_reason: string | null;
};

export const getAdminRegistrations = async (status?: string) =>
  (await authedRequest<{ registrations: AdminRegistrationRow[] }>("get", `/admin/player-registrations${status ? `?status=${status}` : ""}`)).registrations;

export const getAdminRegistration = (id: number) =>
  authedRequest<RegistrationView & { id: number; player: { id: number; name: string; email: string; date_of_birth: string | null } }>("get", `/admin/player-registrations/${id}`);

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

import "server-only";

import { authedRequest } from "@/lib/auth/api";
import type {
  PaginationMeta,
  User,
  UserDevice,
} from "@/types/auth";

export function updateProfile(input: {
  name: string;
  email: string;
  /** Left out, the phone stays as it is; an empty string clears it. */
  phone?: string;
  current_password?: string;
}) {
  return authedRequest<{ user: User }>("put", "/me", input);
}

export function updatePassword(input: {
  current_password: string;
  password: string;
  password_confirmation: string;
}) {
  return authedRequest<null>("put", "/me/password", input);
}

export function updatePreferences(input: {
  email_notifications?: boolean;
  push_notifications?: boolean;
  timezone?: string | null;
}) {
  return authedRequest<{ user: User }>("put", "/me/preferences", input);
}

export function uploadAvatar(file: Blob, filename = "avatar.jpg") {
  const body = new FormData();
  body.append("avatar", file, filename);
  return authedRequest<{ user: User }>("post", "/me/avatar", body);
}

export function deleteAvatar() {
  return authedRequest<{ user: User }>("delete", "/me/avatar");
}

/** The profile banner: an uploaded image or a preset key. */
export function uploadBanner(file: Blob, filename = "banner.png") {
  const body = new FormData();
  body.append("banner", file, filename);
  return authedRequest<{ user: User }>("post", "/me/banner", body);
}

export function setBannerPreset(preset: string) {
  return authedRequest<{ user: User }>("post", "/me/banner", { preset });
}

export function deleteBanner() {
  return authedRequest<{ user: User }>("delete", "/me/banner");
}

export function signOutOtherSessions(input: {
  current_password: string;
  include_current?: boolean;
}) {
  return authedRequest<{ revoked: number; signed_out_current: boolean }>(
    "delete",
    "/me/sessions",
    input,
  );
}

export function listDevices() {
  return authedRequest<{ devices: UserDevice[] }>("get", "/me/devices");
}

export function listDeviceHistory(page = 1) {
  return authedRequest<{ devices: UserDevice[]; meta: PaginationMeta }>(
    "get",
    `/me/devices/history?page=${encodeURIComponent(String(page))}`,
  );
}

export function revokeDevice(id: number) {
  return authedRequest<null>("delete", `/me/devices/${id}`);
}

export function forgetDevice(id: number) {
  return authedRequest<null>("delete", `/me/devices/${id}/history`);
}

export function clearDeviceHistory() {
  return authedRequest<{ removed: number }>("delete", "/me/devices/history");
}

export function deleteAccount(input: { current_password: string }) {
  return authedRequest<null>("delete", "/me", input);
}

export function getTwoFactorStatus() {
  return authedRequest<{ enabled: boolean; pending_confirmation: boolean }>(
    "get",
    "/me/two-factor",
  );
}

export function enableTwoFactor(input: { current_password: string }) {
  return authedRequest<{
    secret: string;
    qr_code_svg: string;
    recovery_codes: string[];
  }>("post", "/me/two-factor", input);
}

export function confirmTwoFactor(input: { code: string }) {
  return authedRequest<null>(
    "post",
    "/me/two-factor/confirm",
    input,
  );
}

export function disableTwoFactor(input: { current_password: string }) {
  return authedRequest<null>(
    "delete",
    "/me/two-factor",
    input,
  );
}

export function regenerateRecoveryCodes(input: { current_password: string }) {
  return authedRequest<{ recovery_codes: string[] }>(
    "post",
    "/me/two-factor/recovery-codes",
    input,
  );
}

import "server-only";

import { authedRequest } from "@/lib/auth/api";
import { formatMediaUrl } from "@/lib/media/media-url";
import type { PublicSettings } from "@/lib/settings/public";

export type SmtpEncryption = "tls" | "ssl" | "none";

export type SmtpSettings = {
  enabled: boolean;
  host: string;
  port: number;
  encryption: SmtpEncryption;
  username: string;
  password_set: boolean;
  from_address: string;
  from_name: string;
};

export type StripeKeyState = { set: boolean; source: "settings" | "environment" | "none"; last_four: string | null };

export type PaymentsSettings = {
  gateway: "fake" | "stripe";
  mode: "test" | "live";
  production: boolean;
  webhook_url: string;
  webhook_events: string[];
  test: { secret: StripeKeyState; webhook_secret: StripeKeyState };
  live: { secret: StripeKeyState; webhook_secret: StripeKeyState };
};

export type PaymentsInput = {
  gateway: "fake" | "stripe";
  mode: "test" | "live";
  test_secret?: string;
  test_webhook_secret?: string;
  live_secret?: string;
  live_webhook_secret?: string;
  clear?: string[];
  current_password?: string;
};

export type AdminSettings = {
  general: PublicSettings & { audit_retention_days: number; api_docs_enabled?: boolean; api_docs_admin_enabled?: boolean };
  smtp: SmtpSettings;
  payments: PaymentsSettings;
};

function rewrite(settings: AdminSettings): AdminSettings {
  return {
    ...settings,
    general: {
      ...settings.general,
      logo_url: formatMediaUrl(settings.general.logo_url),
      favicon_url: formatMediaUrl(settings.general.favicon_url),
    },
  };
}

export async function getApplicationSettings() {
  const data = await authedRequest<{ settings: AdminSettings }>("get", "/admin/settings");
  return rewrite(data.settings);
}

export async function saveGeneralSettings(input: {
  name: string;
  short_name: string;
  tagline?: string | null;
  logo_display_mode?: import("@/lib/settings/public").LogoDisplayMode;
  registration_enabled: boolean;
  api_docs_enabled?: boolean;
  api_docs_admin_enabled?: boolean;
  logo_url?: string | null;
  favicon_url?: string | null;
  audit_retention_days?: number;
}) {
  const data = await authedRequest<{ settings: AdminSettings }>(
    "put",
    "/admin/settings/general",
    input,
  );
  return rewrite(data.settings);
}

export async function saveSmtpSettings(input: {
  enabled: boolean;
  host: string;
  port: number;
  encryption: SmtpEncryption;
  username: string;
  password: string;
  from_address: string;
  from_name: string;
}) {
  const data = await authedRequest<{ settings: AdminSettings }>(
    "put",
    "/admin/settings/smtp",
    input,
  );
  return rewrite(data.settings);
}

export async function savePaymentsSettings(input: PaymentsInput) {
  const data = await authedRequest<{ settings: AdminSettings }>(
    "put",
    "/admin/settings/payments",
    input,
  );
  return rewrite(data.settings);
}

export async function testPaymentsConnection() {
  return authedRequest<{ mode: string }>("post", "/admin/settings/payments/test");
}

export async function uploadBrandFile(kind: "logo" | "favicon", file: File) {
  const body = new FormData();
  body.append("file", file);
  const data = await authedRequest<{ settings: AdminSettings }>(
    "post",
    `/admin/settings/${kind}`,
    body,
  );
  return rewrite(data.settings);
}

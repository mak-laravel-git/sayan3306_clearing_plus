import "server-only";

import { NextResponse } from "next/server";
import { laravelHttp } from "@/lib/auth/http";

const responseHeaders = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
};

export const invalidResetLink = "This password reset link is invalid or has expired.";

export function recoveryResponse(body: object, status = 200, retryAfter?: string) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...responseHeaders,
      ...(retryAfter ? { "Retry-After": retryAfter } : {}),
    },
  });
}

type RecoveryInput = {
  email: string;
  token?: string;
  password?: string;
  password_confirmation?: string;
};

export async function callPasswordRecovery(kind: "reset-password" | "forgot-password", input: RecoveryInput) {
  try {
    const upstream = await laravelHttp.post(`/auth/${kind}`, input, { maxRedirects: 0 });
    if (upstream.status >= 200 && upstream.status < 300) {
      const userId: unknown = upstream.data?.data?.user_id;
      return {
        ok: true as const,
        userId: typeof userId === "number" || typeof userId === "string" ? userId : undefined,
      };
    }

    if (upstream.status === 429) {
      const retry = upstream.headers["retry-after"];
      const retryAfter = typeof retry === "number" || (typeof retry === "string" && /^\d{1,6}$/.test(retry))
        ? String(retry)
        : undefined;
      return {
        ok: false as const,
        response: recoveryResponse({ message: "Too many attempts. Please wait and try again." }, 429, retryAfter),
      };
    }

    if (upstream.status === 422) {
      const errors: Record<string, unknown> = upstream.data?.errors ?? {};
      const fieldErrors: Record<string, string[]> = {};
      for (const field of ["password", "password_confirmation"]) {
        const messages = errors[field];
        if (Array.isArray(messages)) {
          fieldErrors[field] = messages.filter((message): message is string =>
            typeof message === "string" && message.length <= 256 &&
            ![input.token, input.email, input.password, input.password_confirmation].some(
              (credential) => credential && message.includes(credential),
            ),
          );
        }
      }
      return {
        ok: false as const,
        response: recoveryResponse({
          message: kind === "reset-password" ? invalidResetLink : "Enter a valid email address.",
          errors: { fieldErrors },
        }, 422),
      };
    }
  } catch {
    // Axios errors can contain the submitted credentials in their request configuration.
  }
  return {
    ok: false as const,
    response: recoveryResponse({ message: "Password recovery is temporarily unavailable. Please try again." }, 503),
  };
}

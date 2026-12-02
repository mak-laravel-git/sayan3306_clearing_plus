/** Browser-safe helper for calling this app's own `/api/auth/*` BFF routes. */
export type AuthApiError = {
  message: string;
  errors?: { fieldErrors?: Record<string, string[]>; formErrors?: string[] };
  details?: { message?: string };
  status?: number;
  retryAfter?: number;
};

export async function postAuthApi<T>(
  path: string,
  body: unknown,
): Promise<{ ok: true; data: T } | { ok: false; error: AuthApiError }> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const json = (await response.json().catch(() => null)) as
      (T & AuthApiError) | null;

    if (!response.ok) {
      return {
        ok: false,
        error: {
          ...((json as AuthApiError) ?? { message: "Request failed" }),
          status: response.status,
          retryAfter: Number(response.headers.get("Retry-After")) || undefined,
        },
      };
    }

    return { ok: true, data: json as T };
  } catch {
    return {
      ok: false,
      error: { message: "Unable to reach the authentication service." },
    };
  }
}

const FRIENDLY_AUTH_MESSAGES: Record<string, string> = {
  "This API only accepts requests from the trusted application.":
    "Sign-in is temporarily unavailable. Please try again in a moment.",
  "Login failed": "Unable to sign in. Check your email and password, then try again.",
  "Request failed": "Something went wrong. Please try again.",
};

/** First message worth showing the user from a failed auth API call. */
export function firstAuthErrorMessage(error: AuthApiError): string {
  const fieldMessage = Object.values(error.errors?.fieldErrors ?? {})[0]?.[0];
  const formMessage = error.errors?.formErrors?.[0];
  const raw =
    error.details?.message ?? fieldMessage ?? formMessage ?? error.message;

  return FRIENDLY_AUTH_MESSAGES[raw] ?? raw;
}

export function recoveryRetryMessage(retryAfter?: number): string {
  if (!retryAfter) return "Too many attempts. Wait a moment and try again.";
  const minutes = Math.ceil(retryAfter / 60);
  return minutes === 1
    ? "Too many attempts. Try again in about a minute."
    : `Too many attempts. Try again in about ${minutes} minutes.`;
}

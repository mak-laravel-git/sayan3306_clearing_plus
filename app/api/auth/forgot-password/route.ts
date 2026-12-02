import { z } from "zod";

import { callPasswordRecovery, recoveryResponse } from "@/lib/auth/password-recovery";

const schema = z.object({ email: z.string().trim().email().max(254) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return recoveryResponse({ message: "Enter a valid email address." }, 422);
  }

  const result = await callPasswordRecovery("forgot-password", parsed.data);
  return result.ok
    ? recoveryResponse({ message: "If an account exists for that email, a password reset link has been sent." })
    : result.response;
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { createSession } from "@/lib/auth/auth-cookies";
import { requestGuardianAccept } from "@/lib/auth/laravel-auth";
import { authErrorResponse } from "@/lib/auth/route-error";
import { storeVerificationChallenge } from "@/lib/auth/verification-cookie";

const schema = z
  .object({
    name: z.string().min(1).max(255),
    password: z.string().min(12),
    password_confirmation: z.string().min(12),
    accept_terms: z.literal(true),
    consent: z.literal(true),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match.",
    path: ["password_confirmation"],
  });

/** A new guardian accepts; signed in at once, or the email code first when the policy asks, like a new sign-up. */
export async function POST(request: Request, context: { params: Promise<{ token: string }> }) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ message: "Invalid payload", errors: parsed.error.flatten() }, { status: 422 });
    }

    const { token } = await context.params;
    const result = await requestGuardianAccept(token, parsed.data);

    if ("verification_required" in result) {
      await storeVerificationChallenge(result.challenge_token);
      return NextResponse.json({ verification_required: true, email: result.email }, { status: 201 });
    }

    await createSession({
      accessToken: result.access_token,
      sessionEndsAt: result.session_ends_at * 1000,
      user: result.user,
    });

    return NextResponse.json({ user: result.user }, { status: 201 });
  } catch (error) {
    return authErrorResponse(error, "Unable to accept the invitation.");
  }
}

import { NextResponse } from "next/server";

import { authedRequest } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";

/** A guardian who already has an account and is signed in links themselves with their own token. */
export async function POST(_request: Request, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    await authedRequest("post", `/public/guardian-invitations/${encodeURIComponent(token)}/accept`, { consent: true }, { onSessionExpired: "throw" });
    return NextResponse.json({ linked: true });
  } catch (error) {
    return authErrorResponse(error, "Unable to accept the invitation.");
  }
}

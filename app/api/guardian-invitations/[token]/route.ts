import { NextResponse } from "next/server";

import { requestGuardianInvitation } from "@/lib/auth/laravel-auth";
import { authErrorResponse } from "@/lib/auth/route-error";

export async function GET(_request: Request, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    return NextResponse.json(await requestGuardianInvitation(token));
  } catch (error) {
    return authErrorResponse(error, "This invitation could not be opened.");
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { laravelHttp, unwrapOrThrow } from "@/lib/auth/http";
import { authErrorResponse } from "@/lib/auth/route-error";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  role: z.string().trim().min(1).max(40),
  country: z.string().trim().min(1).max(80),
});

/** The public "Register interest" form: stored by the API so the team can follow it up. */
export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json({ message: "Please fill in every field with a valid email." }, { status: 422 });
  }

  try {
    unwrapOrThrow(await laravelHttp.post("/public/interest", parsed.data));

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    return authErrorResponse(error, "We could not save that. Please try again.");
  }
}

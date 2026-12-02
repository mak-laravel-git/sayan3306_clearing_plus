import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/auth-cookies";
import { ApiError } from "@/lib/auth/api-error";
import { laravelHttp, unwrapOrThrow } from "@/lib/auth/http";
import type { UserSummary } from "@/lib/nav";

const headers = {
  "Cache-Control": "private, no-store",
  "Cross-Origin-Resource-Policy": "same-origin",
};

const guest = () => NextResponse.json({ message: "Unauthenticated" }, { status: 401, headers });

export async function GET() {
  const session = await getSession();
  if (!session?.accessToken) return guest();

  try {
    const response = await laravelHttp.get("/auth/viewer", {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    });
    const { user } = unwrapOrThrow<{ user: UserSummary }>(response);

    return NextResponse.json({ user }, { headers });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return guest();
    return NextResponse.json({ message: "The session could not be checked." }, { status: 503, headers });
  }
}

import { NextResponse } from "next/server";

import { authedDownload } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";

/** The photo a reviewer judges. The API allows it only to a person who may review registrations. */
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    if (!/^\d+$/.test(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });

    const file = await authedDownload(`/api/v1/admin/player-registrations/${id}/photo`);
    return new NextResponse(file.data, {
      headers: { "Content-Type": file.contentType, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch (error) {
    return authErrorResponse(error, "The photo could not be opened.");
  }
}

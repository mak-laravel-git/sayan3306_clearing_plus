import { NextResponse } from "next/server";

import { authedDownload } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";

/** The signed contract of a placement. The API allows it only to people who manage placements. */
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    if (!/^\d+$/.test(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });

    const file = await authedDownload(`/api/v1/admin/placements/${id}/contract`);
    return new NextResponse(file.data, {
      headers: { "Content-Type": file.contentType, "Content-Disposition": "inline", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch (error) {
    return authErrorResponse(error, "The contract could not be opened.");
  }
}

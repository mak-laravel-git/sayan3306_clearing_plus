import { NextResponse } from "next/server";

import { authedDownload } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";

/** A file attached to a concern. The API allows it only to the safeguarding team. */
export async function GET(_request: Request, context: { params: Promise<{ report: string; attachment: string }> }) {
  try {
    const { report, attachment } = await context.params;
    if (!/^\d+$/.test(report) || !/^\d+$/.test(attachment)) return NextResponse.json({ message: "Not found" }, { status: 404 });

    const file = await authedDownload(`/api/v1/admin/safeguarding-reports/${report}/attachments/${attachment}`);
    return new NextResponse(file.data, {
      headers: { "Content-Type": file.contentType, "Content-Disposition": "inline", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch (error) {
    return authErrorResponse(error, "The file could not be opened.");
  }
}

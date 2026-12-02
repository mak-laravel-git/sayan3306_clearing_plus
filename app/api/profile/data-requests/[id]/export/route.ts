import { NextResponse } from "next/server";

import { exportLink } from "@/lib/account/api";
import { authedDownload } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";

/** The person's own data export, fetched with their token and handed over as a download. */
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    if (!/^\d+$/.test(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });

    const file = await authedDownload(await exportLink(Number(id)));

    return new NextResponse(file.data, {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": 'attachment; filename="my-data.json"',
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return authErrorResponse(error, "The export could not be opened.");
  }
}

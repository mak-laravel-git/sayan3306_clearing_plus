import { NextResponse } from "next/server";

import { documentLink } from "@/lib/account/api";
import { authedDownload } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";

/**
 * Opens one private paper. The browser never sees the signed link: this route
 * asks the API for it with the person's token, fetches the file with the same
 * token and passes it on. The API decides who may open it.
 */
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    if (!/^\d+$/.test(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });

    const file = await authedDownload(await documentLink(Number(id)));

    return new NextResponse(file.data, {
      headers: {
        "Content-Type": file.contentType,
        "Content-Disposition": file.disposition ?? "attachment",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return authErrorResponse(error, "The file could not be opened.");
  }
}

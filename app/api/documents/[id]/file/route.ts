import { NextResponse } from "next/server";

import { documentLink } from "@/lib/account/api";
import { authedDownload } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";

/**
 * Opens one private paper (as a download, or inline for a preview). The browser never sees the signed link: this route
 * asks the API for it with the person's token, fetches the file with the same
 * token and passes it on. The API decides who may open it.
 */
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    if (!/^\d+$/.test(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });

    const file = await authedDownload(await documentLink(Number(id)));

    // `?inline=1` shows a PDF or picture in the page. Only these three kinds are ever stored, whatever the name says.
    const inline = new URL(request.url).searchParams.get("inline") === "1" && /^(application\/pdf|image\/(jpeg|png))$/.test(file.contentType);

    return new NextResponse(file.data, {
      headers: {
        "Content-Type": file.contentType,
        "Content-Disposition": inline ? "inline" : (file.disposition ?? "attachment"),
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return authErrorResponse(error, "The file could not be opened.");
  }
}

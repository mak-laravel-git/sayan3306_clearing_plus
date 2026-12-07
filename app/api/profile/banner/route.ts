import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { ApiError } from "@/lib/auth/api-error";
import { getSession, updateSession } from "@/lib/auth/auth-cookies";
import { deleteBanner, setBannerPreset, uploadBanner } from "@/lib/auth/profile";
import { rejectOversizedBody } from "@/lib/http/body-limit";

/** Matches AllowedBanner::MAX_KILOBYTES on the API. */
const BANNER_MAX_BYTES = 5 * 1024 * 1024;

function errorResponse(error: unknown, fallback: string) {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
    return NextResponse.json({ message: error.message }, { status: error.status });
  }
  return NextResponse.json({ message: fallback }, { status: 500 });
}

const unauthenticated = () => NextResponse.json({ message: "Unauthenticated" }, { status: 401 });

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return unauthenticated();

  const oversized = rejectOversizedBody(request, BANNER_MAX_BYTES);
  if (oversized) return oversized;

  try {
    let result;
    if ((request.headers.get("content-type") ?? "").includes("application/json")) {
      const body = (await request.json()) as { preset?: unknown };
      if (typeof body.preset !== "string") return NextResponse.json({ message: "Choose a banner." }, { status: 422 });
      result = await setBannerPreset(body.preset);
    } else {
      const file = (await request.formData()).get("banner");
      if (!(file instanceof File) || file.size === 0) return NextResponse.json({ message: "Choose an image file." }, { status: 422 });
      result = await uploadBanner(file, file.name || "banner.png");
    }

    await updateSession({ ...session, user: result.user });
    revalidatePath("/account/profile");
    return NextResponse.json({ message: "Banner updated successfully.", user: result.user });
  } catch (error) {
    return errorResponse(error, "Unable to update the banner.");
  }
}

export async function DELETE() {
  const session = await getSession();
  if (!session) return unauthenticated();

  try {
    const result = await deleteBanner();
    await updateSession({ ...session, user: result.user });
    revalidatePath("/account/profile");
    return NextResponse.json({ message: "Banner removed successfully.", user: result.user });
  } catch (error) {
    return errorResponse(error, "Unable to remove the banner.");
  }
}

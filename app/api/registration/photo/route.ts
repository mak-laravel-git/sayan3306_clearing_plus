import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { authedDownload } from "@/lib/auth/api";
import { authErrorResponse } from "@/lib/auth/route-error";
import { rejectOversizedBody } from "@/lib/http/body-limit";
import { deleteRegistrationPhoto, uploadRegistrationPhoto } from "@/lib/registration/api";

/** Matches AllowedAvatar::MAX_KILOBYTES on the API. */
const PHOTO_MAX_BYTES = 5 * 1024 * 1024;

/** The player's own registration photo. The API checks who is asking; the browser never sees a storage path. */
export async function GET() {
  try {
    const file = await authedDownload("/api/v1/player/registration/photo");
    return new NextResponse(file.data, {
      headers: { "Content-Type": file.contentType, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch (error) {
    return authErrorResponse(error, "The photo could not be opened.");
  }
}

export async function POST(request: Request) {
  const oversized = rejectOversizedBody(request, PHOTO_MAX_BYTES);
  if (oversized) return oversized;

  try {
    const file = (await request.formData()).get("photo");
    if (!(file instanceof File) || file.size === 0) return NextResponse.json({ message: "Choose an image file." }, { status: 422 });
    await uploadRegistrationPhoto(file, file.name || "photo.png");
    revalidatePath("/player/registration");
    return NextResponse.json({ message: "Photo saved." });
  } catch (error) {
    return authErrorResponse(error, "Unable to save the photo.");
  }
}

export async function DELETE() {
  try {
    await deleteRegistrationPhoto();
    revalidatePath("/player/registration");
    return NextResponse.json({ message: "Photo removed." });
  } catch (error) {
    return authErrorResponse(error, "Unable to remove the photo.");
  }
}

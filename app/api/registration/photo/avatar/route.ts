import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getSession, updateSession } from "@/lib/auth/auth-cookies";
import { authErrorResponse } from "@/lib/auth/route-error";
import { copyRegistrationPhotoToAvatar } from "@/lib/registration/api";

/** Copies the approved registration photo over as the public profile picture. */
export async function POST() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });

  try {
    const result = await copyRegistrationPhotoToAvatar();
    await updateSession({ ...session, user: result.user });
    revalidatePath("/account/profile");
    return NextResponse.json({ message: "Profile picture updated." });
  } catch (error) {
    return authErrorResponse(error, "Unable to update the profile picture.");
  }
}

import { z } from "zod";

import { deleteSession, getSession } from "@/lib/auth/auth-cookies";
import { callPasswordRecovery, invalidResetLink, recoveryResponse } from "@/lib/auth/password-recovery";

const link = z.object({
  token: z.string().min(1).max(255),
  email: z.string().trim().email().max(254),
});

const passwords = z.object({
  password: z.string().min(12, "Password must be at least 12 characters."),
  password_confirmation: z.string().min(1, "Confirm your new password."),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Passwords do not match.",
  path: ["password_confirmation"],
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsedLink = link.safeParse(json);
  if (!parsedLink.success) return recoveryResponse({ message: invalidResetLink }, 422);

  const parsedPasswords = passwords.safeParse(json);
  if (!parsedPasswords.success) {
    return recoveryResponse({ message: "Check your new password.", errors: parsedPasswords.error.flatten() }, 422);
  }

  const result = await callPasswordRecovery("reset-password", { ...parsedLink.data, ...parsedPasswords.data });
  if (!result.ok) return result.response;

  const session = await getSession();
  const sameAccount = session && (result.userId !== undefined
    ? String(session.user.id) === String(result.userId)
    : session.user.email.trim().toLowerCase() === parsedLink.data.email.toLowerCase());

  if (sameAccount) await deleteSession();

  return recoveryResponse({
    message: "Password has been reset successfully.",
    accountSwitchRequired: Boolean(session && !sameAccount),
  });
}

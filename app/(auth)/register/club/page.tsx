import { redirect } from "next/navigation";

/** Clubs do not register from scratch: they find themselves on the pre-registered list and activate. */
export default function ClubRegisterPage() {
  redirect("/activate-club");
}

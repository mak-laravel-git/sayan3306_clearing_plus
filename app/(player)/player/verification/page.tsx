import { VerificationScreen } from "@/components/player/verification-screen"
import { getDocuments } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"
import { getRegistration } from "@/lib/registration/api"
import { buildVerification } from "@/lib/registration/verification"

export default async function Page() {
  await requirePortal("player")
  const [registration, documents] = await Promise.all([getRegistration(), getDocuments()])

  return <VerificationScreen summary={buildVerification(registration, documents)} />
}

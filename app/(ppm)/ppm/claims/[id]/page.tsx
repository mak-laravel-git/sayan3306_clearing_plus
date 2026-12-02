import { notFound } from "next/navigation"

import { ClaimReview } from "@/components/ppm/claim-review"
import { RouteReady } from "@/components/transitions/route-ready"
import { requirePortal } from "@/lib/auth/dal"
import { ppmClaimsSample } from "@/lib/preview/ppm"

export default async function ClaimReviewPage({ params }: PageProps<"/ppm/claims/[id]">) {
  const [, { id }] = await Promise.all([requirePortal("ppm"), params])
  const claim = ppmClaimsSample.find((item) => item.id === id)
  if (!claim) notFound()

  return (
    <>
      <RouteReady />
      <ClaimReview key={claim.id} claim={claim} />
    </>
  )
}

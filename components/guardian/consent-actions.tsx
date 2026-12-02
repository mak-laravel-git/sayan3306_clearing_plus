"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { toast } from "sonner"

import { grantConsentAction, withdrawConsentAction } from "@/app/(guardian)/guardian/actions"
import { Button } from "@/components/ui/button"

/** Grant/withdraw buttons for one guarded player's football profile consent. */
export function ConsentActions({ playerId, consentGiven }: { playerId: number; consentGiven: boolean }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const run = (action: (id: number) => Promise<{ ok: boolean; message: string }>) => {
    startTransition(async () => {
      const result = await action(playerId)
      if (result.ok) {
        toast.success(result.message)
        router.refresh()
      } else {
        toast.error(result.message)
      }
    })
  }

  return consentGiven ? (
    <Button size="sm" variant="outline" disabled={pending} onClick={() => run(withdrawConsentAction)}>
      Withdraw consent
    </Button>
  ) : (
    <Button size="sm" disabled={pending} onClick={() => run(grantConsentAction)}>
      Give consent
    </Button>
  )
}

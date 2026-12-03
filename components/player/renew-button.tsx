"use client"

import { Mail } from "lucide-react"

import { previewToast } from "@/components/portal-ui/preview-toast"
import { Button } from "@/components/ui/button"

/** Manual renewal: the player renews when they choose, there is no auto-renew. */
export function RenewButton() {
  return (
    <Button className="mt-5 w-full" variant="outline" onClick={() => previewToast("Starting renewal")}>
      <Mail data-icon="inline-start" aria-hidden /> Renew now
    </Button>
  )
}

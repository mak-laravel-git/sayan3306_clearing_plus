"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"

import { reportConcernAction } from "@/app/(guardian)/guardian/actions"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function SafeguardingForm() {
  const [state, formAction, pending] = useActionState(reportConcernAction, null)

  useEffect(() => {
    if (!state) return
    if (state.ok) {
      toast.success(state.message)
    } else {
      toast.error(state.message)
    }
  }, [state])

  return (
    <form action={formAction} className="space-y-3">
      <Textarea
        name="summary"
        required
        minLength={10}
        maxLength={4000}
        rows={5}
        placeholder="What happened? Include names and dates if you can."
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={pending}>
          Send to the safeguarding team
        </Button>
      </div>
    </form>
  )
}

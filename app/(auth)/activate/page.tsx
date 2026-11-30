"use client"

import { useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import { toast } from "sonner"

import { AuthOtpField } from "@/components/auth/auth-otp-field"
import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel"
import PasswordInput from "@/components/forms/password-input"
import TextLink from "@/components/forms/text-link"
import { RouteReady } from "@/components/transitions/route-ready"
import { useTransitionRouter } from "@/components/transitions/transition-provider"
import { Input } from "@/components/ui/input"
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client"

function ActivateForm() {
  const router = useTransitionRouter()
  const params = useSearchParams()
  const [email, setEmail] = useState(params.get("email") ?? "")
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [confirmation, setConfirmation] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()

    if (password !== confirmation) {
      toast.error("Passwords do not match.")
      return
    }

    setBusy(true)
    const result = await postAuthApi<{ message: string }>("/api/auth/activate", {
      email,
      code,
      password,
      password_confirmation: confirmation,
    })
    setBusy(false)

    if (!result.ok) {
      toast.error(firstAuthErrorMessage(result.error), { duration: 4000 })
      return
    }

    toast.success("Account activated. Sign in with your new password.")
    router.push("/login")
  }

  return (
    <AuthPanel
      eyebrow="Invitation"
      title="Activate your account"
      description="Enter the code from your invitation email and choose a password for Clearing+."
      footer={
        <p>
          Already activated? <TextLink href="/login">Sign in</TextLink>
        </p>
      }
    >
      <RouteReady />
      <form onSubmit={submit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="activate-email" className="text-[0.8125rem] font-semibold tracking-tight text-cp-navy">
            Email
          </label>
          <Input
            id="activate-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <p className="text-[0.8125rem] font-semibold tracking-tight text-cp-navy">Code from the email</p>
          <AuthOtpField value={code} onChange={setCode} />
        </div>
        <div className="space-y-2">
          <label htmlFor="activate-password" className="text-[0.8125rem] font-semibold tracking-tight text-cp-navy">
            New password
          </label>
          <PasswordInput
            id="activate-password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="activate-confirm" className="text-[0.8125rem] font-semibold tracking-tight text-cp-navy">
            Confirm password
          </label>
          <PasswordInput
            id="activate-confirm"
            autoComplete="new-password"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            required
          />
        </div>
        <AuthSubmitButton busy={busy}>{busy ? "Activating…" : "Activate account"}</AuthSubmitButton>
      </form>
    </AuthPanel>
  )
}

export default function ActivatePage() {
  return (
    <Suspense
      fallback={
        <AuthPanel title="Activate your account" description="Loading…">
          <div className="h-40 animate-pulse rounded-2xl bg-cp-paper" />
        </AuthPanel>
      }
    >
      <ActivateForm />
    </Suspense>
  )
}

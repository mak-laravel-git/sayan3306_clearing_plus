"use client"

import TextLink from "@/components/forms/text-link"
import type { Route } from "next"
import { useEffect, useState, useSyncExternalStore } from "react"
import { toast } from "sonner"

import { AuthOtpField } from "@/components/auth/auth-otp-field"
import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { useTransitionRouter } from "@/components/transitions/transition-provider"
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client"
import { afterSignUpFor, safeNextFor } from "@/lib/auth/portals"
import { safeRedirectPath } from "@/lib/auth/redirect"
import type { User } from "@/types/auth"

const RESEND_SECONDS = 60

function subscribeSession() {
  return () => {}
}

function readVerifyEmail() {
  return sessionStorage.getItem("verify_email")
}

export default function VerifyEmailPage() {
  const router = useTransitionRouter()
  const email = useSyncExternalStore(subscribeSession, readVerifyEmail, () => null)
  const [code, setCode] = useState("")
  const [busy, setBusy] = useState(false)
  const [resending, setResending] = useState(false)
  const [error, setError] = useState("")
  const [wait, setWait] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (!readVerifyEmail()) router.replace("/login")
  }, [email, router])

  useEffect(() => {
    if (!email || wait <= 0) return
    const timer = window.setTimeout(() => setWait((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [email, wait])

  function expired() {
    sessionStorage.removeItem("verify_email")
    router.replace("/login")
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (busy || resending || !/^\d{6}$/.test(code)) return

    setError("")
    setBusy(true)
    const result = await postAuthApi<{ user: User } | { two_factor: true }>("/api/auth/verify-email", {
      code,
    })
    setBusy(false)

    if (!result.ok) {
      setError(firstAuthErrorMessage(result.error))
      if (result.error.status === 401) expired()
      return
    }

    sessionStorage.removeItem("verify_email")

    if ("two_factor" in result.data) {
      router.push("/two-factor-challenge")
      return
    }

    const requested = safeRedirectPath(sessionStorage.getItem("challenge_next"), "/")
    const next = (requested === "/" ? afterSignUpFor(result.data.user) : safeNextFor(result.data.user, requested)) as Route
    sessionStorage.removeItem("challenge_next")

    toast.success("Email verified")
    router.push(next)
    router.refresh()
  }

  async function resend() {
    if (busy || resending || wait > 0) return
    setError("")
    setResending(true)
    const result = await postAuthApi<{ message: string }>("/api/auth/resend-verification", {})
    setResending(false)

    if (!result.ok) {
      setError(firstAuthErrorMessage(result.error))
      if (result.error.status === 401) expired()
      return
    }

    setCode("")
    toast.success("A new code is on its way.")
    setWait(RESEND_SECONDS)
  }

  if (!email) {
    return (
      <AuthPanel eyebrow="Email verification" title="Check your email" description="Loading…">
        <div className="h-40 animate-pulse rounded-2xl bg-background" />
      </AuthPanel>
    )
  }

  return (
    <AuthPanel
      eyebrow="Email verification"
      title="Check your email"
      description={
        <>
          We sent a 6-digit code to <strong className="font-semibold text-secondary">{email}</strong>. It
          works for ten minutes.
        </>
      }
      footer={
        <div className="space-y-3">
          <p>
            Need another code?{" "}
            <button
              type="button"
              onClick={() => void resend()}
              disabled={wait > 0 || busy || resending}
              className="font-semibold text-primary underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-60 disabled:no-underline"
            >
              {wait > 0 ? `Send a new code in ${wait}s` : resending ? "Sending…" : "Send a new code"}
            </button>
          </p>
          <TextLink href="/login">Back to sign in</TextLink>
        </div>
      }
    >
      <RouteReady />
      <form onSubmit={submit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="email-verification-code" className="text-sm font-medium">Verification code</label>
          <AuthOtpField
            id="email-verification-code"
            value={code}
            onChange={(value) => {
              setCode(value)
              setError("")
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "email-verification-error" : undefined}
            disabled={busy || resending}
            autoFocus
          />
          {error ? <p id="email-verification-error" role="alert" className="text-sm text-destructive">{error}</p> : null}
        </div>
        <AuthSubmitButton busy={busy} disabled={resending || code.length !== 6}>{busy ? "Verifying…" : "Verify and continue"}</AuthSubmitButton>
      </form>
    </AuthPanel>
  )
}
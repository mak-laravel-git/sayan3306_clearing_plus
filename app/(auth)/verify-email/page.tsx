"use client"

import type { Route } from "next"
import { useEffect, useState, useSyncExternalStore } from "react"
import { toast } from "sonner"

import { AuthOtpField } from "@/components/auth/auth-otp-field"
import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { useTransitionRouter } from "@/components/transitions/transition-provider"
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client"
import { safeNextFor } from "@/lib/auth/portals"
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
  const [wait, setWait] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (!email) router.replace("/login")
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
    if (!/^\d{6}$/.test(code)) {
      toast.error("Enter the 6-digit code.")
      return
    }

    setBusy(true)
    const result = await postAuthApi<{ user: User } | { two_factor: true }>("/api/auth/verify-email", {
      code,
    })
    setBusy(false)

    if (!result.ok) {
      toast.error(firstAuthErrorMessage(result.error), { duration: 4000 })
      if (result.error.status === 401) expired()
      return
    }

    sessionStorage.removeItem("verify_email")

    if ("two_factor" in result.data) {
      router.push("/two-factor-challenge")
      return
    }

    const next = safeNextFor(
      result.data.user,
      safeRedirectPath(sessionStorage.getItem("challenge_next"), "/"),
    ) as Route
    sessionStorage.removeItem("challenge_next")

    toast.success("Email verified")
    router.push(next)
    router.refresh()
  }

  async function resend() {
    const result = await postAuthApi<{ message: string }>("/api/auth/resend-verification", {})

    if (!result.ok) {
      toast.error(firstAuthErrorMessage(result.error), { duration: 4000 })
      if (result.error.status === 401) expired()
      return
    }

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
        <p>
          Did not get it?{" "}
          <button
            type="button"
            onClick={() => void resend()}
            disabled={wait > 0}
            className="font-semibold text-primary underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-60 disabled:no-underline"
          >
            {wait > 0 ? `Send a new code in ${wait}s` : "Send a new code"}
          </button>
        </p>
      }
    >
      <RouteReady />
      <form onSubmit={submit} className="space-y-6">
        <AuthOtpField value={code} onChange={setCode} autoFocus />
        <AuthSubmitButton busy={busy}>{busy ? "Verifying…" : "Verify and continue"}</AuthSubmitButton>
      </form>
    </AuthPanel>
  )
}
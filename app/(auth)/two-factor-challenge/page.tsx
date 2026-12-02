"use client"

import type { Route } from "next"
import { useEffect, useState, useSyncExternalStore } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { AuthOtpField } from "@/components/auth/auth-otp-field"
import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel"
import TextLink from "@/components/forms/text-link"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/forms/form"
import { RouteReady } from "@/components/transitions/route-ready"
import { useTransitionRouter } from "@/components/transitions/transition-provider"
import { Input } from "@/components/ui/input"
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client"
import { safeNextFor } from "@/lib/auth/portals"
import { safeRedirectPath } from "@/lib/auth/redirect"
import type { User } from "@/types/auth"

const codeSchema = z.object({
  code: z.string().length(6, "Enter the 6-digit code"),
})
const recoverySchema = z.object({
  recovery_code: z.string().min(1, "Enter a recovery code"),
})

type CodeValues = z.infer<typeof codeSchema>
type RecoveryValues = z.infer<typeof recoverySchema>

function subscribeSession() {
  return () => {}
}

function readChallengeNext() {
  return sessionStorage.getItem("challenge_next")
}

export default function TwoFactorChallengePage() {
  const router = useTransitionRouter()
  const challengeNext = useSyncExternalStore(subscribeSession, readChallengeNext, () => null)
  const [error, setError] = useState("")
  const [useRecoveryCode, setUseRecoveryCode] = useState(false)

  useEffect(() => {
    if (!readChallengeNext()) {
      router.replace("/login")
    }
  }, [challengeNext, router])

  const codeForm = useForm<CodeValues>({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: "" },
  })

  const recoveryForm = useForm<RecoveryValues>({
    resolver: zodResolver(recoverySchema),
    defaultValues: { recovery_code: "" },
  })

  async function completeChallenge(body: Record<string, string>) {
    setError("")
    const result = await postAuthApi<{ user: User }>("/api/auth/two-factor-challenge", body)

    if (!result.ok) {
      setError(firstAuthErrorMessage(result.error))
      if (result.error.status === 401) {
        sessionStorage.removeItem("challenge_next")
        router.replace("/login")
      }
      return
    }

    const next = safeNextFor(result.data.user, safeRedirectPath(challengeNext, "/")) as Route
    sessionStorage.removeItem("challenge_next")

    toast.success("Verified")
    router.push(next)
    router.refresh()
  }

  if (!challengeNext) {
    return (
      <AuthPanel eyebrow="Security check" title="Two-factor verification" description="Loading…">
        <div className="h-40 animate-pulse rounded-2xl bg-background" />
      </AuthPanel>
    )
  }

  return (
    <AuthPanel
      eyebrow="Security check"
      title="Two-factor verification"
      description={
        useRecoveryCode
          ? "Enter one of your recovery codes to finish signing in."
          : "Enter the 6-digit code from your authenticator app."
      }
      footer={
        <div className="space-y-3">
          <button
            type="button"
            disabled={codeForm.formState.isSubmitting || recoveryForm.formState.isSubmitting}
            onClick={() => { setError(""); setUseRecoveryCode((prev) => !prev) }}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {useRecoveryCode ? "Use an authenticator code instead" : "Use a recovery code instead"}
          </button>
          <p>
            <TextLink href="/login">Back to sign in</TextLink>
          </p>
        </div>
      }
    >
      <RouteReady />
      {error ? <p role="alert" className="mb-4 text-sm text-destructive">{error}</p> : null}
      {useRecoveryCode ? (
        <Form {...recoveryForm}>
          <form
            onSubmit={recoveryForm.handleSubmit((values) =>
              completeChallenge({ recovery_code: values.recovery_code }),
            )}
            className="space-y-5"
          >
            <FormField
              control={recoveryForm.control}
              name="recovery_code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Recovery code</FormLabel>
                  <FormControl>
                    <Input autoComplete="one-time-code" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <AuthSubmitButton busy={recoveryForm.formState.isSubmitting}>
              {recoveryForm.formState.isSubmitting ? "Verifying…" : "Verify"}
            </AuthSubmitButton>
          </form>
        </Form>
      ) : (
        <Form {...codeForm}>
          <form
            onSubmit={codeForm.handleSubmit((values) => completeChallenge({ code: values.code }))}
            className="space-y-6"
          >
            <FormField
              control={codeForm.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Authentication code</FormLabel>
                  <FormControl>
                    <AuthOtpField
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      name={field.name}
                      autoFocus
                    />
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />
            <AuthSubmitButton busy={codeForm.formState.isSubmitting}>
              {codeForm.formState.isSubmitting ? "Verifying…" : "Verify"}
            </AuthSubmitButton>
          </form>
        </Form>
      )}
    </AuthPanel>
  )
}
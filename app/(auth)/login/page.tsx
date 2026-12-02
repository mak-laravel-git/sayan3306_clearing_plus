"use client"

import type { Route } from "next"
import { useSearchParams } from "next/navigation"
import { useTransitionRouter } from "@/components/transitions/transition-provider"
import { Suspense, useEffect, useRef, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel"
import PasswordInput from "@/components/forms/password-input"
import TextLink from "@/components/forms/text-link"
import { RouteReady } from "@/components/transitions/route-ready"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/forms/form"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client"
import { safeNextFor } from "@/lib/auth/portals"
import { safeRedirectPath } from "@/lib/auth/redirect"
import { SESSION_EXPIRED_REASON } from "@/lib/auth/session-expired"
import type { User } from "@/types/auth"

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean(),
})

type LoginValues = z.infer<typeof loginSchema>

function LoginForm() {
  const router = useTransitionRouter()
  const searchParams = useSearchParams()
  const sessionExpired = searchParams.get("reason") === SESSION_EXPIRED_REASON
  const requestedNext = safeRedirectPath(searchParams.get("next"), "/")
  const sessionToastShown = useRef(false)
  const [registrationEnabled, setRegistrationEnabled] = useState(true)

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  })

  useEffect(() => {
    if (sessionExpired && !sessionToastShown.current) {
      sessionToastShown.current = true
      toast.info("Your session ended. Sign in again to pick up where you left off.", { duration: 4000 })
    }
  }, [sessionExpired])

  const passwordChanged = searchParams.get("password_changed") === "1"
  const passwordToastShown = useRef(false)
  useEffect(() => {
    if (passwordChanged && !passwordToastShown.current) {
      passwordToastShown.current = true
      toast.success("Password changed. Sign in again with the new password.")
    }
  }, [passwordChanged])

  useEffect(() => {
    void fetch("/api/settings/public")
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { registration_enabled?: boolean } | null) => {
        if (body && body.registration_enabled === false) setRegistrationEnabled(false)
      })
      .catch(() => undefined)
  }, [])

  async function onSubmit(values: LoginValues) {
    const result = await postAuthApi<
      | { user: User }
      | { two_factor: true }
      | { verification_required: true; email: string }
    >("/api/auth/login", values)

    if (!result.ok) {
      toast.error(firstAuthErrorMessage(result.error), { duration: 4000 })
      return
    }

    if ("verification_required" in result.data) {
      sessionStorage.setItem("verify_email", result.data.email)
      sessionStorage.setItem("challenge_next", requestedNext)
      router.push("/verify-email")
      return
    }

    if ("two_factor" in result.data && result.data.two_factor) {
      sessionStorage.setItem("challenge_next", requestedNext)
      router.push("/two-factor-challenge")
      return
    }

    if ("user" in result.data) {
      toast.success("Signed in")
      router.push(safeNextFor(result.data.user, requestedNext) as Route)
      router.refresh()
    }
  }

  return (
    <AuthPanel
      eyebrow="Sign in"
      title="Welcome back"
      description="Access your Clearing+ workspace — Claims, consent, placements and Job+."
      footer={
        registrationEnabled ? (
          <p>
            Don&apos;t have an account? <TextLink href="/register">Create one</TextLink>
          </p>
        ) : null
      }
    >
      <RouteReady />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between gap-3">
                  <FormLabel>Password</FormLabel>
                  <TextLink href="/forgot-password" className="text-xs font-semibold text-primary">
                    Forgot password?
                  </TextLink>
                </div>
                <FormControl>
                  <PasswordInput autoComplete="current-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="remember"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="login-remember"
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked === true)}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                  <Label htmlFor="login-remember" className="font-normal text-secondary/75">
                    Remember me on this device
                  </Label>
                </div>
              </FormItem>
            )}
          />

          <AuthSubmitButton busy={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Signing in…" : "Sign in"}
          </AuthSubmitButton>
        </form>
      </Form>
    </AuthPanel>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <AuthPanel title="Welcome back" description="Loading…">
          <div className="h-40 animate-pulse rounded-2xl bg-background" />
        </AuthPanel>
      }
    >
      <LoginForm />
    </Suspense>
  )
}

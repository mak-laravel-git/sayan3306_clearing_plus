"use client"

import { useSearchParams } from "next/navigation"
import { useTransitionRouter } from "@/components/transitions/transition-provider"
import { Suspense } from "react"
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
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client"

const schema = z
  .object({
    password: z.string().min(12, "Password must be at least 12 characters"),
    password_confirmation: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match.",
    path: ["password_confirmation"],
  })

type Values = z.infer<typeof schema>

function ResetPasswordForm() {
  const router = useTransitionRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token") ?? ""
  const email = searchParams.get("email") ?? ""

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", password_confirmation: "" },
  })

  async function onSubmit(values: Values) {
    const result = await postAuthApi<{ message: string }>("/api/auth/reset-password", {
      token,
      email,
      ...values,
    })

    if (!result.ok) {
      toast.error(firstAuthErrorMessage(result.error), { duration: 4000 })
      return
    }

    toast.success("Password updated. You can sign in now.")
    router.push("/login")
  }

  if (!token || !email) {
    return (
      <AuthPanel
        eyebrow="Reset link"
        title="Invalid reset link"
        description="This password reset link is missing required information. Request a new one below."
        footer={
          <p>
            <TextLink href="/forgot-password">Request a new link</TextLink>
          </p>
        }
      >
        <div className="rounded-2xl border border-secondary/10 bg-background/80 px-4 py-4 text-sm text-secondary/70">
          Links expire for security. A fresh email will get you back into your workspace.
        </div>
      </AuthPanel>
    )
  }

  return (
    <AuthPanel
      eyebrow="New password"
      title="Reset your password"
      description={
        <>
          Choose a new password for <strong className="font-semibold text-secondary">{email}</strong>.
        </>
      }
      footer={
        <p>
          <TextLink href="/login">Back to sign in</TextLink>
        </p>
      }
    >
      <RouteReady />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New password</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password_confirmation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm new password</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <AuthSubmitButton busy={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Resetting…" : "Reset password"}
          </AuthSubmitButton>
        </form>
      </Form>
    </AuthPanel>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <AuthPanel title="Reset your password" description="Loading…">
          <div className="h-40 animate-pulse rounded-2xl bg-background" />
        </AuthPanel>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  )
}

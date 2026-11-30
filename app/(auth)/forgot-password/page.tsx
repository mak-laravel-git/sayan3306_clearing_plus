"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel"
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
import { Input } from "@/components/ui/input"
import { postAuthApi } from "@/lib/auth/client"

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
})

type Values = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  })

  async function onSubmit(values: Values) {
    await postAuthApi("/api/auth/forgot-password", values)
    setSent(true)
    toast.success("If an account exists for that email, a password reset link has been sent.", {
      duration: 4000,
    })
  }

  return (
    <AuthPanel
      eyebrow="Account recovery"
      title="Forgot your password?"
      description="Enter the email on your Clearing+ account and we will send a secure reset link."
      footer={
        <p>
          <TextLink href="/login">Back to sign in</TextLink>
        </p>
      }
    >
      <RouteReady />
      {sent ? (
        <div className="rounded-2xl border border-cp-primary/15 bg-cp-primary/5 px-4 py-5 text-sm leading-6 text-cp-navy/80">
          Check your inbox for the reset link. It may take a minute to arrive — and spam folders are
          worth a glance.
        </div>
      ) : (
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
            <AuthSubmitButton busy={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Sending…" : "Send reset link"}
            </AuthSubmitButton>
          </form>
        </Form>
      )}
    </AuthPanel>
  )
}

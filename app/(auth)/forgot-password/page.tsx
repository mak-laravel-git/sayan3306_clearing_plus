"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel";
import TextLink from "@/components/forms/text-link";
import { RouteReady } from "@/components/transitions/route-ready";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/forms/form";
import { Input } from "@/components/ui/input";
import { postAuthApi } from "@/lib/auth/client";

const schema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
});

type Values = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: Values) {
    form.clearErrors("root");
    const result = await postAuthApi("/api/auth/forgot-password", values);
    if (
      !result.ok &&
      (result.error.status === 429 || (result.error.status ?? 500) >= 500)
    ) {
      form.setError("root", {
        message:
          result.error.status === 429
            ? "Too many attempts. Wait a moment and try again."
            : "We could not request a reset link. Try again shortly.",
      });
      return;
    }
    setSent(true);
  }

  return (
    <AuthPanel
      eyebrow="Account recovery"
      title={sent ? "Check your email" : "Reset your password"}
      description={
        sent
          ? "If an account exists for that email, we sent a link to reset the password."
          : "Enter the email address for your Clearing+ account."
      }
      footer={
        <p>
          <TextLink href="/login">Back to sign in</TextLink>
        </p>
      }
    >
      <RouteReady />
      {sent ? (
        <div
          role="status"
          className="rounded-2xl border border-border bg-muted/40 px-4 py-4 text-sm leading-6 text-muted-foreground lg:px-5 lg:py-5"
        >
          The email may take a minute to arrive. Check your spam folder if you
          cannot find it.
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
            {form.formState.errors.root?.message ? (
              <p role="alert" className="text-sm text-destructive">
                {form.formState.errors.root.message}
              </p>
            ) : null}
            <AuthSubmitButton busy={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Sending…" : "Send reset link"}
            </AuthSubmitButton>
          </form>
        </Form>
      )}
    </AuthPanel>
  );
}

"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { logoutAction } from "@/lib/actions/logout";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { AuthPanel, AuthSubmitButton } from "@/components/auth/auth-panel"
import PasswordInput from "@/components/forms/password-input"
import TextLink from "@/components/forms/text-link"
import { RouteReady } from "@/components/transitions/route-ready"
import {
  Form,
  FormControl,
  FormField,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/forms/form"
import { firstAuthErrorMessage, postAuthApi, recoveryRetryMessage } from "@/lib/auth/client"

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

type Link = { token: string; email: string };
type ResetResult = { accountSwitchRequired: boolean };

export function ResetPasswordForm() {
  const [link, setLink] = useState<Link | null>();
  const [completed, setCompleted] = useState<ResetResult>();
  const [invalidLink, setInvalidLink] = useState(false);
  const readLink = useRef(false);

  useLayoutEffect(() => {
    if (readLink.current) return;
    readLink.current = true;
    const { pathname, search, hash } = window.location;
    const params = new URLSearchParams(search);
    const token = params.get("token");
    const email = params.get("email");

    if (search || hash) {
      window.history.replaceState(null, "", pathname);
    }

    // Read the browser URL after hydration, then keep the credentials in component memory.
    setLink(token && email ? { token, email } : null);
  }, []);

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", password_confirmation: "" },
  });

  async function onSubmit(values: Values) {
    if (!link) return;
    form.clearErrors("root");
    setInvalidLink(false);

    const result = await postAuthApi<ResetResult>("/api/auth/reset-password", { ...link, ...values });
    if (!result.ok) {
      const fields = result.error.errors?.fieldErrors;
      if (fields?.password?.[0] || fields?.password_confirmation?.[0]) {
        for (const field of ["password", "password_confirmation"] as const) {
          if (fields[field]?.[0]) form.setError(field, { message: fields[field][0] });
        }
        return;
      }

      setInvalidLink(result.error.status === 422);
      form.setError("root", {
        message: result.error.status === 429
          ? recoveryRetryMessage(result.error.retryAfter)
          : firstAuthErrorMessage(result.error),
      });
      return;
    }

    form.reset();
    setLink(null);
    setCompleted(result.data);
  }

  if (completed) {
    return (
      <AuthPanel
        title="Password updated"
        description={completed.accountSwitchRequired
          ? "You’re signed in to a different account. Switch accounts to sign in with your new password."
          : "Sign in with your new password to continue."}
        footer={completed.accountSwitchRequired ? (
          <form action={logoutAction}>
            <AuthSubmitButton>Switch account</AuthSubmitButton>
          </form>
        ) : (
          <TextLink href="/login">Sign in</TextLink>
        )}
      >
        <RouteReady />
      </AuthPanel>
    );
  }

  if (link === undefined) {
    return (
      <AuthPanel title="Reset your password" description="Loading…">
        <div className="h-40 animate-pulse rounded-2xl bg-background" />
      </AuthPanel>
    );
  }

  const token = link?.token;
  const email = link?.email;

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
        <RouteReady />
      </AuthPanel>
    )
  }

  return (
    <AuthPanel
      eyebrow="New password"
      title="Reset your password"
      description={
        <>
          Choose a new password for your account.
        </>
      }
      footer={
        <p>
          <TextLink href="/">Back to home</TextLink>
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
                <FormDescription>Use at least 12 characters.</FormDescription>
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

          {form.formState.errors.root?.message ? (
            <div role="alert" className="space-y-2 text-sm">
              <p className="text-destructive">{form.formState.errors.root.message}</p>
              {invalidLink ? <TextLink href="/forgot-password">Request a new reset link</TextLink> : null}
            </div>
          ) : null}
          <AuthSubmitButton busy={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Resetting…" : "Reset password"}
          </AuthSubmitButton>
        </form>
      </Form>
    </AuthPanel>
  )
}

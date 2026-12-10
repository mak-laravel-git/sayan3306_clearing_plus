"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format, startOfDay, subYears } from "date-fns";
import { ArrowLeft } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { DatePicker } from "@/components/forms/date-picker";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/forms/form";
import PasswordInput from "@/components/forms/password-input";
import TextLink from "@/components/forms/text-link";
import { RouteReady } from "@/components/transitions/route-ready";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { useTransitionRouter } from "@/components/transitions/transition-provider";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { firstAuthErrorMessage, postAuthApi } from "@/lib/auth/client";
import { afterSignUpFor } from "@/lib/auth/portals";
import type { User } from "@/types/auth";

/** The API refuses anyone under 16; the picker simply never offers those dates. */
const MIN_AGE = 16;

const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your full name"),
    email: z.string().min(1, "Enter your email address").email("Enter a valid email address"),
    password: z.string().min(12, "Use at least 12 characters"),
    password_confirmation: z.string().min(1, "Confirm your password"),
    date_of_birth: z.string().min(1, "Choose your date of birth"),
    accept_terms: z.boolean().refine((value) => value, {
      message: "You need to agree to the terms and privacy notice.",
    }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  });

type RegisterValues = z.infer<typeof registerSchema>;

const labelClass = "text-[13px] font-medium text-white/90";
const inputClass = "h-10 border-white/20 bg-white/10 text-white placeholder:text-white/45 focus-visible:border-white/60 focus-visible:ring-white/25";
const errorClass = "text-xs text-red-300";
const linkClass = "text-white decoration-white/40";

function parseDate(value: string): Date | undefined {
  if (!value) return undefined;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export default function RegisterPlayerPage() {
  const router = useTransitionRouter();

  useEffect(() => {
    void fetch("/api/settings/public")
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { registration_enabled?: boolean } | null) => {
        if (body && body.registration_enabled === false) router.replace("/login");
      })
      .catch(() => undefined);
  }, [router]);

  const latestBirthday = useMemo(() => startOfDay(subYears(new Date(), MIN_AGE)), []);

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
      date_of_birth: "",
      accept_terms: false,
    },
  });

  async function onSubmit(values: RegisterValues) {
    form.clearErrors("root");
    const result = await postAuthApi<{ user: User } | { verification_required: true; email: string }>(
      "/api/auth/register",
      values,
    );

    if (!result.ok) {
      // A refused field is explained under that field; anything else is shown above the button.
      const fieldErrors = result.error.errors?.fieldErrors ?? {};
      const fields = Object.keys(fieldErrors).filter((name): name is keyof RegisterValues => name in values);
      if (fields.length > 0) {
        fields.forEach((name, index) =>
          form.setError(name, { message: fieldErrors[name]?.[0] ?? "Check this field" }, { shouldFocus: index === 0 }),
        );
      } else {
        form.setError("root", { message: firstAuthErrorMessage(result.error) });
      }
      return;
    }

    // The email has to be confirmed with a code before a session exists.
    if ("verification_required" in result.data) {
      sessionStorage.setItem("verify_email", result.data.email);
      toast.success("Account created. Check your email for the code.");
      router.push("/verify-email");
      return;
    }

    toast.success("Account created");
    router.push(afterSignUpFor(result.data.user));
    router.refresh();
  }

  const submitting = form.formState.isSubmitting;

  return (
    <div className="w-full max-w-2xl">
      <RouteReady />

      <div className="text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Step 1 of 3 · Account</p>
        <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Create your player account</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/70">
          Confirm your email, then finish your football profile at your own pace.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mt-6 grid gap-x-4 gap-y-3.5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Full name</FormLabel>
                <FormControl>
                  <Input autoComplete="name" className={inputClass} {...field} />
                </FormControl>
                <FormMessage className={errorClass} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date_of_birth"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Date of birth</FormLabel>
                <FormControl>
                  <DatePicker
                    value={parseDate(field.value)}
                    onChange={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                    placeholder={`Select date (${MIN_AGE}+)`}
                    startMonth={new Date(1960, 0)}
                    endMonth={latestBirthday}
                    disabled={{ after: latestBirthday }}
                    className="h-10 border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white data-[empty=true]:text-white/50"
                  />
                </FormControl>
                <FormMessage className={errorClass} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel className={labelClass}>Email</FormLabel>
                <FormControl>
                  <Input type="email" inputMode="email" autoComplete="email" className={inputClass} {...field} />
                </FormControl>
                <FormMessage className={errorClass} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Password</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" placeholder="At least 12 characters" className={inputClass} {...field} />
                </FormControl>
                <FormMessage className={errorClass} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password_confirmation"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>Confirm password</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" className={inputClass} {...field} />
                </FormControl>
                <FormMessage className={errorClass} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="accept_terms"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="register-terms"
                    className="mt-0.5 border-white/50 bg-white/10"
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked === true)}
                  />
                  <Label htmlFor="register-terms" className="text-sm leading-5 font-normal text-white/75">
                    I agree to the <TextLink href="/terms" className={linkClass}>terms</TextLink> and the{" "}
                    <TextLink href="/privacy-policy" className={linkClass}>privacy notice</TextLink>.
                  </Label>
                </div>
                <FormMessage className={errorClass} />
              </FormItem>
            )}
          />

          {form.formState.errors.root?.message ? (
            <p role="alert" className="text-sm text-red-300 sm:col-span-2">
              {form.formState.errors.root.message}
            </p>
          ) : null}

          <Button type="submit" className="h-11 w-full text-sm shadow-[0_10px_30px_-12px_#0e8a4fCC] sm:col-span-2" disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"}
          </Button>
        </form>
      </Form>

      <div className="mt-4 text-center">
        <Link
          href="/register"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Choose another way to join
        </Link>
      </div>
    </div>
  );
}

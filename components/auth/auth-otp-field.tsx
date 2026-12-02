"use client"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { cn } from "cn"

type AuthOtpFieldProps = {
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  name?: string
  disabled?: boolean
  className?: string
  autoFocus?: boolean
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: React.AriaAttributes["aria-invalid"]
}

/** 6-digit one-time code field for the auth flows, built on the shadcn InputOTP. */
export function AuthOtpField({
  value,
  onChange,
  onBlur,
  name,
  disabled,
  className,
  autoFocus,
  ...inputProps
}: AuthOtpFieldProps) {
  return (
    <InputOTP
      {...inputProps}
      aria-label="6-digit verification code"
      maxLength={6}
      pattern={REGEXP_ONLY_DIGITS}
      pasteTransformer={(text) => text.replace(/\D/g, "")}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      name={name}
      disabled={disabled}
      autoFocus={autoFocus}
      inputMode="numeric"
      autoComplete="one-time-code"
      containerClassName={cn("w-full justify-center gap-2", className)}
    >
      <InputOTPGroup>
        <InputOTPSlot className="size-8 min-[380px]:size-10 sm:size-12" index={0} />
        <InputOTPSlot className="size-8 min-[380px]:size-10 sm:size-12" index={1} />
        <InputOTPSlot className="size-8 min-[380px]:size-10 sm:size-12" index={2} />
      </InputOTPGroup>
      <InputOTPSeparator aria-hidden className="hidden min-[380px]:flex" />
      <InputOTPGroup>
        <InputOTPSlot className="size-8 min-[380px]:size-10 sm:size-12" index={3} />
        <InputOTPSlot className="size-8 min-[380px]:size-10 sm:size-12" index={4} />
        <InputOTPSlot className="size-8 min-[380px]:size-10 sm:size-12" index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}

"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { cn } from "cn";

type AuthOtpFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  disabled?: boolean;
  className?: string;
  autoFocus?: boolean;
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
};

const slotClass =
  "size-8 min-[380px]:size-10 sm:size-12 lg:size-14 lg:rounded-xl lg:border-border lg:bg-muted lg:text-xl";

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
      containerClassName={cn("w-full justify-start gap-2 lg:gap-3", className)}
    >
      <InputOTPGroup className="lg:gap-2.5">
        <InputOTPSlot className={slotClass} index={0} />
        <InputOTPSlot className={slotClass} index={1} />
        <InputOTPSlot className={slotClass} index={2} />
      </InputOTPGroup>
      <InputOTPSeparator aria-hidden className="hidden min-[380px]:flex" />
      <InputOTPGroup className="lg:gap-2.5">
        <InputOTPSlot className={slotClass} index={3} />
        <InputOTPSlot className={slotClass} index={4} />
        <InputOTPSlot className={slotClass} index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}

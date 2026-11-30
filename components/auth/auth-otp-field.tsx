"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"

import { cn } from "cn"

type AuthOtpFieldProps = {
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  name?: string
  disabled?: boolean
  className?: string
  autoFocus?: boolean
}

function AuthOtpSlot({ index }: { index: number }) {
  const ctx = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = ctx?.slots[index] ?? {}

  return (
    <div
      data-active={isActive || undefined}
      className={cn(
        "relative flex size-12 items-center justify-center rounded-2xl border border-cp-navy/12 bg-cp-paper font-display text-lg font-bold text-cp-navy sm:size-[3.25rem] sm:text-xl",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-[border-color,box-shadow,background-color,transform] duration-150",
        isActive &&
          "z-10 scale-[1.04] border-cp-primary bg-white shadow-[0_0_0_4px_rgba(50,34,194,0.16),0_12px_28px_-14px_rgba(50,34,194,0.5)]",
      )}
    >
      {char}
      {hasFakeCaret ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-5 w-px animate-caret-blink bg-cp-primary duration-1000" />
        </div>
      ) : null}
    </div>
  )
}

/** Branded 6-digit OTP field for Clearing+ auth flows. */
export function AuthOtpField({
  value,
  onChange,
  onBlur,
  name,
  disabled,
  className,
  autoFocus,
}: AuthOtpFieldProps) {
  return (
    <OTPInput
      maxLength={6}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      name={name}
      disabled={disabled}
      autoFocus={autoFocus}
      spellCheck={false}
      containerClassName={cn(
        "flex w-full items-center justify-center gap-2 has-disabled:opacity-50",
        className,
      )}
      className="disabled:cursor-not-allowed"
    >
      <div className="flex items-center gap-2">
        <AuthOtpSlot index={0} />
        <AuthOtpSlot index={1} />
        <AuthOtpSlot index={2} />
      </div>
      <span className="select-none px-0.5 font-display text-xl font-bold text-cp-primary/35" aria-hidden>
        ·
      </span>
      <div className="flex items-center gap-2">
        <AuthOtpSlot index={3} />
        <AuthOtpSlot index={4} />
        <AuthOtpSlot index={5} />
      </div>
    </OTPInput>
  )
}
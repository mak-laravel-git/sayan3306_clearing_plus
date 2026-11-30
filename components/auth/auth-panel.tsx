import type { ButtonHTMLAttributes, ReactNode } from "react"

import { cn } from "cn"

export function AuthPanel({
  eyebrow,
  title,
  description,
  children,
  footer,
  className,
}: {
  eyebrow?: string
  title: string
  description?: ReactNode
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <section className={cn("cp-auth-panel", className)}>
      {eyebrow ? <p className="cp-eyebrow">{eyebrow}</p> : null}
      <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-cp-navy sm:text-[2rem]">{title}</h1>
      {description ? <div className="mt-2 text-sm leading-6 text-cp-navy/65">{description}</div> : null}
      <div className="mt-8">{children}</div>
      {footer ? <div className="mt-6 text-center text-sm text-cp-navy/60">{footer}</div> : null}
    </section>
  )
}

export function AuthSubmitButton({
  children,
  busy,
  className,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return (
    <button
      type="submit"
      disabled={busy || disabled}
      className={cn(
        "cp-pill cp-pill-primary cp-btn-glow mt-2 w-full min-h-12 text-[0.9375rem]",
        (busy || disabled) && "pointer-events-none opacity-60",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

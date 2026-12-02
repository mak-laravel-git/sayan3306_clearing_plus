import Image from "next/image"
import type { ReactNode } from "react"
import { Lock, ShieldCheck, Users } from "lucide-react"

import { Eyebrow } from "@/components/site/eyebrow"
import { TransitionLink as Link } from "@/components/transitions/transition-link"

const pillars = [
  { icon: ShieldCheck, label: "Verified clubs & safeguarded players" },
  { icon: Users, label: "Human Placement Managers on every Claim" },
  { icon: Lock, label: "Contact details stay protected until you say so" },
]

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh bg-background">
      <div className="grid min-h-svh grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,1.15fr)_minmax(28rem,0.85fr)] lg:grid-rows-1">
        {/* Phones and tablets: short brand band; form sheet slides over it. */}
        <header className="relative isolate overflow-hidden bg-secondary px-5 pt-7 pb-16 text-white sm:px-8 lg:hidden">
          <Image src="/marketing/hero-stadium-full.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#081526]/95 via-[#0b2646]/88 to-[#3222c2]/60" />
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/images/brand/clearing-plus-icon.png" alt="" width={40} height={40} className="size-10 object-contain" priority />
            <span className="font-display text-xl font-bold tracking-tight">
              Clearing<span className="text-white/90">+</span>
            </span>
          </Link>
          <p className="mt-6 max-w-xs font-display text-[1.65rem] leading-tight font-semibold tracking-tight">
            Global youth talent, verified.
          </p>
        </header>

        <aside className="relative hidden overflow-hidden lg:block">
          <Image
            src="/marketing/hero-stadium-full.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="58vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#06101c]/97 via-[#0b2646]/90 to-[#3222c2]/58" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_18%,rgba(50,34,194,0.4),transparent_52%)]" />

          <div className="relative z-10 flex h-full flex-col justify-between px-12 py-14 xl:px-16">
            <Link href="/" className="inline-flex items-center gap-3 transition-opacity hover:opacity-90">
              <Image
                src="/images/brand/clearing-plus-icon.png"
                alt=""
                width={48}
                height={48}
                className="size-12 object-contain"
                priority
              />
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                Clearing<span className="text-white/90">+</span>
              </span>
            </Link>

            <div className="max-w-xl">
              <Eyebrow tone="light">Workspace access</Eyebrow>
              <h1 className="font-display mt-5 text-5xl font-semibold tracking-tight text-balance text-white xl:text-[3.5rem] xl:leading-[1.05]">
                Global youth talent, verified.
              </h1>
              <p className="mt-5 max-w-md text-[1.05rem] leading-8 text-white/72">
                Sign in to manage Claims, consent, placements and Job+ pathways — the same safeguarding standards as the
                public site.
              </p>
              <ul className="mt-12 space-y-3.5">
                {pillars.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.07] px-5 py-4 text-[15px] leading-5 text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_0_28px_rgba(50,34,194,0.5)]">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-6">
              <p className="text-xs tracking-[0.18em] text-white/45 uppercase">UK &amp; worldwide pathways</p>
              <p className="inline-flex items-center gap-2 text-xs text-white/55">
                <Lock className="size-3.5" aria-hidden />
                Encrypted session
              </p>
            </div>
          </div>
        </aside>

        {/* Desktop form column: distinct white workspace panel */}
        <div className="relative -mt-8 flex flex-col rounded-t-[2rem] bg-card px-5 py-8 sm:px-8 lg:mt-0 lg:rounded-none lg:border-l lg:border-border/70 lg:bg-card lg:px-0 lg:py-0">
          <div className="relative hidden items-center justify-between border-b border-border/70 px-10 py-5 lg:flex xl:px-14">
            <p className="text-sm font-semibold text-secondary">Secure sign-in</p>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-success" aria-hidden />
              Protected access
            </p>
          </div>

          <div className="relative flex flex-1 flex-col justify-center px-5 sm:px-8 lg:px-10 lg:py-12 xl:px-14">
            <div
              className="pointer-events-none absolute inset-0 hidden lg:block"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse at 100% 0%, color-mix(in srgb, #3222C2 10%, transparent), transparent 40%)",
              }}
              aria-hidden
            />
            <div className="relative mx-auto w-full max-w-[26.5rem] max-sm:pb-10 lg:mx-0 lg:max-w-[27.5rem]">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

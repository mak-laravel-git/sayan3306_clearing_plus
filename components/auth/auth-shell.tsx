import Image from "next/image"
import type { ReactNode } from "react"
import { ShieldCheck, Users, Lock } from "lucide-react"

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
      <div className="grid min-h-svh grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)] lg:grid-rows-1">
        {/* Phones and tablets: a short brand band, with the form on a sheet that slides over it. */}
        <header className="relative isolate overflow-hidden bg-secondary px-5 pt-7 pb-16 text-white sm:px-8 lg:hidden">
          <Image src="/marketing/hero-stadium-full.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#081526]/95 via-[#0b2646]/88 to-[#3222c2]/60" />
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/images/brand/clearing-plus-icon.png" alt="" width={40} height={40} className="size-10 object-contain" priority />
            <span className="font-display text-xl font-bold tracking-tight">
              Clearing<span className="text-white/90">+</span>
            </span>
          </Link>
          <p className="mt-6 max-w-xs font-display text-[1.65rem] leading-tight font-semibold tracking-tight">Global youth talent, verified.</p>
        </header>

        <aside className="relative hidden overflow-hidden lg:block">
          <Image
            src="/marketing/hero-stadium-full.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="55vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#081526]/96 via-[#0b2646]/88 to-[#3222c2]/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(50,34,194,0.35),transparent_55%)]" />

          <div className="relative z-10 flex h-full flex-col justify-between px-10 py-12 xl:px-14">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/brand/clearing-plus-icon.png"
                alt=""
                width={44}
                height={44}
                className="size-11 object-contain"
                priority
              />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Clearing<span className="text-white/90">+</span>
              </span>
            </Link>

            <div className="max-w-lg">
              <Eyebrow tone="light">Workspace access</Eyebrow>
              <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-balance text-white xl:text-5xl">
                Global youth talent, verified.
              </h1>
              <p className="mt-4 text-base leading-7 text-white/70">
                Sign in to manage Claims, consent, placements and Job+ pathways — the same safeguarding standards as the
                public site.
              </p>
              <ul className="mt-10 space-y-3">
                {pillars.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 backdrop-blur-md"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/90 text-white shadow-[0_0_24px_rgba(50,34,194,0.45)]">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs tracking-wide text-white/45 uppercase">UK &amp; worldwide pathways</p>
          </div>
        </aside>

        <div className="relative -mt-8 flex flex-col justify-center rounded-t-[2rem] bg-card px-5 py-8 sm:px-8 lg:mt-0 lg:rounded-none lg:bg-transparent lg:px-12 lg:py-12 xl:px-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 90% 10%, color-mix(in srgb, #3222C2 18%, transparent), transparent 45%), radial-gradient(ellipse at 10% 90%, color-mix(in srgb, #457B9C 14%, transparent), transparent 40%)",
            }}
            aria-hidden
          />

          <div className="relative mx-auto w-full max-w-[26rem] max-sm:pb-10">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

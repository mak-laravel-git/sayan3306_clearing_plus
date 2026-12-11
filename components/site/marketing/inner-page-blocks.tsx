import Image from "next/image"
import type { ReactNode } from "react"

import { Eyebrow } from "@/components/site/eyebrow"
import { PillLink } from "@/components/site/marketing/pill-link"
import { cn } from "cn"

/** Inner-page hero from the Figma frames: navy block, 40% photo, two navy gradients, 1280 container. */
export function DarkHero({
  eyebrow,
  title,
  lead,
  imageSrc,
  actions,
  priority = true,
  className,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: string
  imageSrc: string
  actions?: ReactNode
  priority?: boolean
  className?: string
}) {
  return (
    <section className={cn("relative isolate w-full overflow-hidden bg-[#0b1d33] text-white", className)}>
      <Image
        src={imageSrc}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#0b1d33] via-[#0b1d33]/90 to-[#0b1d33]/30"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1d33] to-transparent to-50%" />
      <div className="relative mx-auto w-full max-w-[1280px] px-6 pt-20 pb-16 md:px-8 md:pt-32 lg:pt-44 lg:pb-28">
        {eyebrow ? (
          <Eyebrow className="text-[11px]/[16.5px] font-bold tracking-[0.2em] text-[#8CA2BC] before:w-7">
            {eyebrow}
          </Eyebrow>
        ) : null}
        <h1 className="font-display mt-5 max-w-[896px] text-4xl/[1.02] font-extrabold tracking-[-0.035em] md:text-6xl/[1.02] lg:text-[72px]/[73.44px]">
          {title}
        </h1>
        {lead ? <p className="mt-6 max-w-2xl text-lg/[29.25px] text-white/65">{lead}</p> : null}
        {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  )
}

/** Eyebrow + Manrope 48px heading (+ optional lead) used above every Figma content section. */
export function BlockHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: string
  className?: string
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <Eyebrow className="text-[11px]/[16.5px] font-bold tracking-[0.2em] before:w-7">{eyebrow}</Eyebrow>
      ) : null}
      <h2 className="font-display mt-4 text-3xl/[1.03] font-extrabold tracking-[-0.035em] text-secondary md:text-5xl/[49.44px]">
        {title}
      </h2>
      {lead ? <p className="mt-5 text-lg/[29.25px] text-[#45556C]">{lead}</p> : null}
    </div>
  )
}

/** Rounded navy call-to-action panel, as at the foot of the Figma inner pages. */
export function CtaBanner({
  title,
  lead,
  primary,
  secondary,
  glow = "lime",
}: {
  title: string
  lead: string
  primary: { href: string; label: string; external?: boolean }
  secondary?: { href: string; label: string }
  /** Lime blob (How it works) or indigo wash (Grassroots) behind the copy. */
  glow?: "lime" | "indigo"
}) {
  return (
    <section className="w-full bg-white pb-16 md:pb-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
        <div className="relative isolate overflow-hidden rounded-[36px] bg-secondary">
          {glow === "lime" ? (
            <div
              aria-hidden
              className="absolute -top-20 -right-20 -z-10 size-72 rounded-full bg-[#B6F24B]/20 blur-[77px]"
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_100%_0%,rgba(14,138,79,0.45),transparent_55%)]"
            />
          )}
          <div className="flex flex-col justify-between gap-8 p-8 md:p-14 lg:flex-row lg:items-center lg:gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl/[1] font-extrabold tracking-[-0.025em] text-white md:text-5xl/[48px]">
                {title}
              </h2>
              <p className="mt-4 text-lg/7 text-white/60">{lead}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PillLink href={primary.href} variant="light" size="pill-lg" external={primary.external}>
                {primary.label}
              </PillLink>
              {secondary ? (
                <PillLink href={secondary.href} variant="glass" size="pill-lg">
                  {secondary.label}
                </PillLink>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

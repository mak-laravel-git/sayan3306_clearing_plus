import { Check, Plus, X } from "lucide-react"
import Image from "next/image"
import type { Route } from "next"
import type { ComponentType, ReactNode } from "react"

import { Eyebrow } from "@/components/site/eyebrow"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "cn"

/* ---------- layout ---------- */

/** Full-width band with the Figma rhythm: 112px vertical padding, 1280 container with 32px gutters. */
export function Band({
  tone = "white",
  className,
  innerClassName,
  children,
}: {
  tone?: "white" | "mist" | "navy"
  className?: string
  innerClassName?: string
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        tone === "white" && "bg-white",
        tone === "mist" && "bg-[#F5F7FA]",
        tone === "navy" && "bg-secondary text-white",
        className,
      )}
    >
      <div className={cn("mx-auto w-full max-w-[1280px] px-4 py-16 md:px-8 md:py-28", innerClassName)}>
        {children}
      </div>
    </section>
  )
}

export function BandHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  titleClassName,
  leadClassName,
  className,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: string
  tone?: "dark" | "light"
  titleClassName?: string
  leadClassName?: string
  className?: string
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <Eyebrow tone={tone === "light" ? "mist" : "primary"}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={cn(
          "font-display text-[32px]/[1.05] font-extrabold tracking-[-0.035em] md:text-5xl/[49.44px]",
          eyebrow && "mt-4",
          tone === "light" ? "text-white" : "text-secondary",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 text-base/7 md:text-lg/[29.25px]",
            tone === "light" ? "text-white/65" : "text-muted-foreground",
            leadClassName,
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  )
}

/* ---------- hero ---------- */

export function PageHero({
  eyebrow,
  title,
  lead,
  imageSrc,
  actions,
  className,
}: {
  eyebrow: string
  title: string
  lead?: string
  imageSrc: string
  actions?: ReactNode
  className?: string
}) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-secondary text-white", className)}>
      <Image
        src={imageSrc}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover opacity-40"
      />
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0b1d33] via-[#0b1d33]/90 to-[#0b1d33]/30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1d33] to-transparent to-50%" />
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-24 pb-16 md:px-8 md:pt-44 md:pb-28">
        <Eyebrow tone="mist">
          {eyebrow}
        </Eyebrow>
        <h1 className="font-display mt-5 max-w-4xl text-[40px]/[1.02] font-extrabold tracking-[-0.035em] md:text-7xl/[73.44px]">
          {title}
        </h1>
        {lead ? <p className="mt-6 max-w-2xl text-base/7 text-white/65 md:text-lg/[29.25px]">{lead}</p> : null}
        {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  )
}

/* ---------- feature cards ---------- */

export type IconComponent = ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>

export function FeatureTile({
  icon: Icon,
  title,
  description,
  tone = "light",
  className,
}: {
  icon: IconComponent
  title: string
  description: string
  tone?: "light" | "dark"
  className?: string
}) {
  const dark = tone === "dark"
  return (
    <Card
      className={cn(
        "gap-0 rounded-[24px] p-7 shadow-none",
        dark ? "border-white/10 bg-primary/[0.16] text-white" : "border-[#E2E8F0]",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-11 place-items-center rounded-2xl text-white",
          dark ? "bg-white/15" : "bg-primary",
        )}
      >
        <Icon className="size-5" strokeWidth={1.67} aria-hidden />
      </span>
      <h3 className={cn("font-display mt-6 text-lg/7 font-bold", dark ? "text-white" : "text-secondary")}>
        {title}
      </h3>
      <p className={cn("mt-2 text-[15px]/[24.375px]", dark ? "text-white/60" : "text-muted-foreground")}>
        {description}
      </p>
    </Card>
  )
}

export function FeatureTileGrid({
  items,
  columns = 3,
  tone,
  className,
}: {
  items: readonly { icon: IconComponent; title: string; description: string }[]
  columns?: 2 | 3 | 4
  tone?: "light" | "dark"
  className?: string
}) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <FeatureTile key={item.title} tone={tone} {...item} />
      ))}
    </div>
  )
}

/* ---------- privacy panels ---------- */

export function PrivacyPanels({
  visible,
  hidden,
  visibleIcon: VisibleIcon,
  hiddenIcon: HiddenIcon,
}: {
  visible: { title: string; items: readonly string[] }
  hidden: { title: string; items: readonly string[] }
  visibleIcon: IconComponent
  hiddenIcon: IconComponent
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="gap-0 rounded-[24px] border-0 bg-primary p-7 text-white shadow-none">
        <h3 className="font-display flex items-center gap-2 text-lg/7 font-bold">
          <VisibleIcon className="size-5 text-[#8CA2BC]" strokeWidth={1.67} aria-hidden />
          {visible.title}
        </h3>
        <ul className="mt-5 grid gap-x-3 gap-y-3 text-sm/5 sm:grid-cols-2">
          {visible.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0" strokeWidth={1.33} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Card>
      <Card className="gap-0 rounded-[24px] border-0 bg-[#0b1d33] p-7 text-white shadow-none">
        <h3 className="font-display flex items-center gap-2 text-lg/7 font-bold">
          <HiddenIcon className="size-5 text-muted-foreground" strokeWidth={1.67} aria-hidden />
          {hidden.title}
        </h3>
        <ul className="mt-5 grid gap-x-3 gap-y-3 text-sm/5 text-white/80 sm:grid-cols-2">
          {hidden.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <X className="mt-0.5 size-4 shrink-0 text-[#FF637E]" strokeWidth={1.33} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

/* ---------- membership ---------- */

export type MembershipTier = {
  id: string
  name: string
  price: string
  period: string
  description: string
  features: readonly string[]
  featured?: boolean
  badge?: string
  ctaLabel: string
  ctaHref: string
}

export function MembershipCards({ tiers }: { tiers: readonly MembershipTier[] }) {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-3">
      {tiers.map((tier) => (
        <Card
          key={tier.id}
          className={cn(
            "relative gap-0 rounded-[24px] p-7 shadow-none",
            tier.featured ? "border-0 bg-primary text-white" : "border-[#E2E8F0] bg-white",
          )}
        >
          {tier.badge ? (
            <Badge className="absolute top-5 right-4 h-auto rounded-full bg-white px-2.5 py-1 text-[11px]/[16.5px] font-bold text-primary">
              {tier.badge}
            </Badge>
          ) : null}
          <p className={cn("text-sm/5 font-semibold", tier.featured ? "text-white/70" : "text-[#62748E]")}>
            {tier.name}
          </p>
          <p className="mt-4 flex items-end gap-1">
            <span
              className={cn(
                "font-display text-5xl/[48px] font-extrabold tracking-[-0.025em]",
                tier.featured ? "text-white" : "text-primary",
              )}
            >
              {tier.price}
            </span>
            <span className={cn("pb-0.5 text-base/6", tier.featured ? "text-white/50" : "text-[#90A1B9]")}>
              {tier.period}
            </span>
          </p>
          <p className={cn("mt-3 text-sm/5", tier.featured ? "text-white/60" : "text-[#45556C]")}>
            {tier.description}
          </p>
          <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm/5">
            {tier.features.map((feature) => (
              <li key={feature} className={cn("flex items-start gap-2.5", tier.featured ? "text-white/80" : "text-[#314158]")}>
                <Check
                  className={cn("mt-0.5 size-4 shrink-0", tier.featured ? "text-white" : "text-primary")}
                  strokeWidth={1.33}
                  aria-hidden
                />
                {feature}
              </li>
            ))}
          </ul>
          <Button
            asChild
            className={cn(
              "mt-7 h-10 w-full rounded-full px-4 text-sm font-semibold",
              tier.featured
                ? "bg-white text-primary shadow-[0_10px_30px_-12px_#fff] hover:bg-white/90"
                : "bg-primary text-white hover:bg-primary/90",
            )}
          >
            <Link href={tier.ctaHref as Route}>{tier.ctaLabel}</Link>
          </Button>
        </Card>
      ))}
    </div>
  )
}

/* ---------- FAQ ---------- */

export function FaqSplit({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string
  title: string
  items: readonly { question: string; answer: string }[]
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="font-display mt-4 text-[32px]/[1.05] font-extrabold tracking-[-0.035em] text-primary md:text-5xl/[49.44px]">
          {title}
        </h2>
      </div>
      <Accordion type="single" collapsible defaultValue="item-0" className="lg:col-span-8">
        {items.map((item, index) => (
          <AccordionItem key={item.question} value={`item-${index}`} className="border-[#E2E8F0]">
            <AccordionTrigger className="group/faq items-center gap-6 rounded-none py-5 text-[17px]/[25.5px] font-semibold text-secondary hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
              <span className="text-left">{item.question}</span>
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-full border border-[#CAD5E2] text-muted-foreground transition-all group-aria-expanded/faq:rotate-45 group-aria-expanded/faq:border-primary group-aria-expanded/faq:bg-primary group-aria-expanded/faq:text-white"
              >
                <Plus className="size-4" strokeWidth={1.33} />
              </span>
            </AccordionTrigger>
            <AccordionContent className="pr-12 pb-5 text-[15px]/[24.375px] text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

/* ---------- numbered steps ---------- */

export function StepTileGrid({
  items,
  className,
}: {
  items: readonly { step: string; title: string; description: string }[]
  className?: string
}) {
  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((item) => (
        <li key={item.step}>
          <Card className="h-full gap-0 rounded-[24px] border-[#E2E8F0] p-7 shadow-none">
            <span className="font-display text-sm/5 font-extrabold text-primary">{item.step}</span>
            <h3 className="font-display mt-3 text-lg/7 font-bold text-secondary">{item.title}</h3>
            <p className="mt-2 text-[15px]/[24.375px] text-[#45556C]">{item.description}</p>
          </Card>
        </li>
      ))}
    </ol>
  )
}

/* ---------- notice + cta ---------- */

export function AlertNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "rounded-2xl border border-[#FF637E]/30 bg-[#FF2056]/10 p-5 text-sm/5 text-[#FFE4E6]",
        className,
      )}
    >
      {children}
    </p>
  )
}

export function GlowPanel({
  title,
  lead,
  action,
}: {
  title: string
  lead: string
  action: ReactNode
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-8 md:py-24">
        <div className="relative isolate overflow-hidden rounded-[36px] bg-secondary p-8 md:p-14">
          <div aria-hidden className="absolute -top-20 right-[-80px] -z-10 size-72 rounded-full bg-primary/20 blur-[77px]" />
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-[32px]/[1.05] font-extrabold tracking-[-0.025em] text-white md:text-5xl/[48px]">
                {title}
              </h2>
              <p className="mt-4 text-base/7 text-white/60 md:text-lg/7">{lead}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">{action}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

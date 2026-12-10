import Image from "next/image"
import type { ReactNode } from "react"

/** The dark greeting at the top of a dashboard: photo, gradient, text, actions and an optional figure on the right (Figma: 1376x218, radius 16, padding 32). */
export function WelcomeBanner({
  title,
  description,
  eyebrow,
  image,
  actions,
  aside,
}: {
  title: string
  description?: string
  eyebrow?: string
  image?: string
  actions?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="relative isolate flex min-h-[150px] items-center justify-between gap-8 overflow-hidden rounded-xl bg-secondary p-8 text-white">
      {image ? <Image src={image} alt="" fill sizes="1376px" className="-z-20 object-cover" /> : null}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-secondary via-secondary/85 to-secondary/40" />
      <div className="max-w-2xl space-y-2">
        {eyebrow ? <p className="text-[10.5px] font-bold tracking-[0.14em] text-white/70 uppercase">{eyebrow}</p> : null}
        <h2 className="font-display text-[28px] leading-9 font-extrabold tracking-tight">{title}</h2>
        {description ? <p className="text-sm leading-6 text-white/75">{description}</p> : null}
        {actions ? <div className="flex flex-wrap gap-3 pt-3">{actions}</div> : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </section>
  )
}

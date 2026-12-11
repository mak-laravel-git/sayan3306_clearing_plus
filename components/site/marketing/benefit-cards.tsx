import type { LucideIcon } from "lucide-react"

/** 3-column grid of outlined cards: primary icon tile, Manrope title, short body (Figma Founding Clubs / Grassroots). */
export function BenefitCards({
  items,
}: {
  items: readonly { icon: LucideIcon; title: string; description: string }[]
}) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, description }) => (
        <li key={title} className="rounded-3xl border border-[#E2E8F0] bg-white p-7">
          <span className="grid size-11 place-items-center rounded-2xl bg-primary text-white">
            <Icon className="size-5" aria-hidden />
          </span>
          <h3 className="font-display mt-6 text-lg/7 font-bold text-[#0b1d33]">{title}</h3>
          <p className="mt-2 text-[15px]/[24.375px] text-[#45556C]">{description}</p>
        </li>
      ))}
    </ul>
  )
}

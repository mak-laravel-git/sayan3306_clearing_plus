import { Check, FileCheck, Lock, Trophy } from "lucide-react"

import { cn } from "cn"

const stages = [
  { label: "Submitted", state: "done" },
  { label: "PPM Review", state: "done" },
  { label: "Approved / Rejected", state: "done" },
  { label: "Player Discussion", state: "done" },
  { label: "Trial & Club Negotiations", state: "current" },
  { label: "Placement", state: "todo" },
] as const

const notes = [
  {
    icon: FileCheck,
    title: "Claim fee: £100",
    body: "Charged when the PPM approves the Claim, and invoiced monthly in one consolidated invoice. Rejected and withdrawn Claims are not charged.",
  },
  {
    icon: Trophy,
    title: "Placement fee",
    body: "The greater of £3,000 or 10% of the first-year contract value, paid by the club on signing. 5% goes to the player’s nominated grassroots club.",
  },
  {
    icon: Lock,
    title: "Controlled contact",
    body: "Messages run between the PPM and the club. The PPM can open a monitored club-to-player channel for this Claim, with the guardian copied for under-18s.",
  },
] as const

/** Six-stage Claim workflow card with a progress rail plus the three fee / contact notes. */
export function ClaimStepper() {
  return (
    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 md:p-10">
      {/* Phones: the six stages run down the page instead of squeezing into one row. */}
      <ol className="md:hidden">
        {stages.map((stage, index) => (
          <li key={stage.label} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold",
                  stage.state === "done" && "bg-primary text-white",
                  stage.state === "current" && "bg-secondary text-white shadow-[0_0_0_4px_rgba(50,34,194,0.35)]",
                  stage.state === "todo" && "bg-[#F1F5F9] text-[#457B9C]",
                )}
              >
                {stage.state === "done" ? <Check className="size-4" strokeWidth={2.5} aria-hidden /> : index + 1}
              </span>
              {index < stages.length - 1 ? <span className={cn("my-1 w-0.5 flex-1", index < 4 ? "bg-primary" : "bg-[#E2E8F0]")} aria-hidden /> : null}
            </div>
            <span
              className={cn(
                "pt-1.5 pb-5 text-sm/5 font-semibold",
                stage.state === "current" && "text-secondary",
                stage.state === "done" && "text-[#45556C]",
                stage.state === "todo" && "text-[#457B9C]",
              )}
            >
              {stage.label}
            </span>
          </li>
        ))}
      </ol>

      <ol className="hidden overflow-x-auto pb-2 md:flex">
        {stages.map((stage, index) => {
          const last = index === stages.length - 1
          const nextDone = index < 4
          return (
            <li key={stage.label} className={cn("flex min-w-[88px]", last ? "flex-none" : "flex-1")}>
              <div className="flex w-[72px] shrink-0 flex-col items-center gap-1.5">
                <span
                  className={cn(
                    "grid size-7 place-items-center rounded-full text-[11px]/[16.5px] font-bold",
                    stage.state === "done" && "bg-primary text-white",
                    stage.state === "current" && "bg-secondary text-white shadow-[0_0_0_4px_rgba(50,34,194,0.5)]",
                    stage.state === "todo" && "bg-[#F1F5F9] text-[#457B9C]",
                  )}
                >
                  {stage.state === "done" ? <Check className="size-3.5" strokeWidth={2.5} aria-hidden /> : index + 1}
                </span>
                <span
                  className={cn(
                    "text-center text-[11px]/[13.75px] font-semibold",
                    stage.state === "current" && "text-secondary",
                    stage.state === "done" && "text-[#45556C]",
                    stage.state === "todo" && "text-[#457B9C]",
                  )}
                >
                  {stage.label}
                </span>
              </div>
              {last ? null : (
                <div className="mt-[13px] flex-1 px-1" aria-hidden>
                  <div className={cn("h-0.5 rounded-full", nextDone ? "bg-primary" : "bg-[#E2E8F0]")} />
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {notes.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl bg-[#F5F7FA] p-5">
            <Icon className="size-5 text-secondary" aria-hidden />
            <h3 className="font-display mt-3 text-base/6 font-bold text-secondary">{title}</h3>
            <p className="mt-1 text-sm/5 text-[#45556C]">{body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

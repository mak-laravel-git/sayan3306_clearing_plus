"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Step = { step: string; title: string; description: string }

const cardClass =
  "flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-7"

export function StepGrid({ items }: { items: readonly Step[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.step} className={cardClass}>
          <span className="font-display text-sm/5 font-extrabold text-primary">{item.step}</span>
          <h3 className="font-display mt-3 text-lg/7 font-bold text-secondary">{item.title}</h3>
          <p className="mt-2 text-[15px]/[24.375px] text-[#45556C]">{item.description}</p>
        </li>
      ))}
    </ol>
  )
}

/** "The player journey" block: pill tab switch (players / clubs) above a 3-column grid of step cards. */
export function JourneyTabs({
  eyebrow,
  title,
  playerSteps,
  clubSteps,
}: {
  eyebrow: string
  title: string
  playerSteps: readonly Step[]
  clubSteps: readonly Step[]
}) {
  return (
    <Tabs defaultValue="players" className="gap-0">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="inline-flex items-center gap-2.5 text-[11px]/[16.5px] font-bold tracking-[0.2em] text-primary uppercase before:inline-block before:h-px before:w-7 before:bg-current">
            {eyebrow}
          </p>
          <h2 className="font-display mt-4 text-3xl/[1.03] font-extrabold tracking-[-0.035em] text-secondary md:text-5xl/[49.44px]">
            {title}
          </h2>
        </div>
        <TabsList className="h-auto rounded-full bg-white p-1 ring-1 ring-[#E2E8F0]">
          <TabsTrigger
            value="players"
            className="h-auto flex-none rounded-full px-3.5 py-1.5 text-[13px]/5 font-semibold text-[#62748E] data-active:bg-white data-active:text-secondary"
          >
            For players
          </TabsTrigger>
          <TabsTrigger
            value="clubs"
            className="h-auto flex-none rounded-full px-3.5 py-1.5 text-[13px]/5 font-semibold text-[#62748E] data-active:bg-white data-active:text-secondary"
          >
            For clubs
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="players" className="mt-12">
        <StepGrid items={playerSteps} />
      </TabsContent>
      <TabsContent value="clubs" className="mt-12">
        <StepGrid items={clubSteps} />
      </TabsContent>
    </Tabs>
  )
}

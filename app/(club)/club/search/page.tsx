import Image from "next/image"

import { DashboardSectionCard, PortalWelcomeBanner } from "@/components/portal/portal-dashboard"
import { peoplePortraits } from "@/content/images"
import { requirePortal } from "@/lib/auth/dal"

const players = [
  {
    name: "Kai Mensah",
    age: 18,
    nation: "England",
    foot: "Left",
    positions: "CM / CAM",
    portrait: peoplePortraits.kaiMensah,
  },
  {
    name: "Theo Asante",
    age: 19,
    nation: "England",
    foot: "Right",
    positions: "CB",
    portrait: peoplePortraits.theoAsante,
  },
  {
    name: "Noah Fischer",
    age: 20,
    nation: "Germany",
    foot: "Left",
    positions: "LW / LM",
    portrait: peoplePortraits.noahFischer,
  },
  {
    name: "Jordan Ellis",
    age: 17,
    nation: "England",
    foot: "Right",
    positions: "ST",
    portrait: peoplePortraits.jordanEllis,
  },
]

export default async function ClubSearchPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Club · Player Search"
        title="Player Search"
        subtitle="Verified, consented profiles only. Submit a Claim to involve the PPM — contact details stay hidden."
      />

      <DashboardSectionCard title="Matching midfield & wide players, 18–21">
        <div className="mb-4 flex flex-wrap gap-2">
          <input
            className="h-10 min-w-[14rem] flex-1 rounded-full border border-border/70 bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cp-primary/30"
            placeholder="Search players…"
            aria-label="Search players"
          />
          <button type="button" className="h-10 rounded-full bg-cp-primary px-5 text-sm font-semibold text-white">
            Filter
          </button>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {players.map((p) => (
            <li key={p.name} className="rounded-2xl border border-border/70 p-4">
              <div className="flex items-center gap-3">
                <Image
                  src={p.portrait}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {p.age} · {p.nation} · {p.foot} · {p.positions}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" className="rounded-lg border px-3 py-1.5 text-xs font-medium">
                  Shortlist
                </button>
                <button type="button" className="rounded-lg bg-cp-primary px-3 py-1.5 text-xs font-semibold text-white">
                  Submit Claim
                </button>
              </div>
            </li>
          ))}
        </ul>
      </DashboardSectionCard>
    </div>
  )
}

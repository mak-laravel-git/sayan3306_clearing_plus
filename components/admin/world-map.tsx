"use client"

import { geoNaturalEarth1, geoPath } from "d3-geo"
import { useMemo, useState } from "react"
import { feature } from "topojson-client"
import type { FeatureCollection } from "geojson"
import type { Topology } from "topojson-specification"
import world from "world-atlas/countries-110m.json"

import type { CountryReportRow } from "@/lib/admin/finance"

const FILL = { green: "#0e8a4f", amber: "#f59e0b", blue: "#7d93ad", grey: "#e2e8f0" } as const
const LABEL = { green: "Live with a National Manager", amber: "Live, no National Manager", blue: "Targeted", grey: "Not active" } as const

/** World names the atlas spells differently from our directory. */
const ALIASES: Record<string, string> = { "United States of America": "United States", "Czechia": "Czech Republic", "Dem. Rep. Congo": "DR Congo", "Bosnia and Herz.": "Bosnia and Herzegovina" }

/** A world map coloured by country status; hovering names the country and its figures, clicking opens it. */
export function WorldMap({ rows, onSelect }: { rows: CountryReportRow[]; onSelect: (country: string) => void }) {
  const [hover, setHover] = useState<string | null>(null)
  const byName = useMemo(() => new Map(rows.map((row) => [row.country, row])), [rows])

  const shapes = useMemo(() => {
    const topology = world as unknown as Topology
    const countries = feature(topology, topology.objects.countries) as unknown as FeatureCollection
    const projection = geoNaturalEarth1().fitSize([960, 460], countries)
    const path = geoPath(projection)

    return countries.features.filter((item) => (item.properties as { name?: string } | null)?.name !== "Antarctica").map((item) => {
      const atlasName = String((item.properties as { name?: string } | null)?.name ?? "")
      return { name: ALIASES[atlasName] ?? atlasName, d: path(item) ?? "" }
    })
  }, [])

  /** The atlas draws the United Kingdom as one country; our directory lists its four nations. */
  const lookup = (name: string) => byName.get(name) ?? (name === "United Kingdom" ? ["England", "Scotland", "Wales", "Northern Ireland"].map((nation) => byName.get(nation)).find(Boolean) : undefined)

  const active = hover ? byName.get(hover) : null

  return (
    <div className="relative">
      <svg viewBox="0 0 960 460" role="img" aria-label="World map of Clearing+ countries" className="h-auto w-full">
        {shapes.map((shape) => {
          const row = lookup(shape.name)
          return (
            <path
              key={shape.name + shape.d.length}
              d={shape.d}
              fill={FILL[row?.light ?? "grey"]}
              stroke="#ffffff"
              strokeWidth={0.5}
              className="cursor-pointer outline-none hover:opacity-80 focus-visible:opacity-80"
              tabIndex={0}
              role="button"
              aria-label={`${shape.name}: ${LABEL[row?.light ?? "grey"]}`}
              onMouseEnter={() => setHover(row ? row.country : null)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelect(row?.country ?? shape.name)}
              onKeyDown={(event) => { if (event.key === "Enter") onSelect(row?.country ?? shape.name) }}
            />
          )
        })}
      </svg>

      {active ? (
        <div className="pointer-events-none absolute top-2 left-2 rounded-lg border bg-background p-3 text-sm shadow-md">
          <p className="font-semibold">{active.country}</p>
          <p className="text-xs text-muted-foreground">{active.national_manager ? `National Manager: ${active.national_manager}` : "No National Manager"}</p>
          <p className="mt-1 text-xs">{active.active_clubs} active clubs · {active.players} players · {active.revenue}</p>
        </div>
      ) : null}

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
        {(Object.keys(FILL) as (keyof typeof FILL)[]).map((key) => (
          <li key={key} className="flex items-center gap-1.5"><span className="size-3 rounded-sm" style={{ background: FILL[key] }} aria-hidden />{LABEL[key]}</li>
        ))}
      </ul>
    </div>
  )
}

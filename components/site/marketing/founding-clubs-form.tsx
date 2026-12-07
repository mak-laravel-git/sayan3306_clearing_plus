"use client"

import { ArrowRight, Info } from "lucide-react"
import { useMemo, useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const fieldClass = "h-11 rounded-xl border-[#E2E8F0] bg-white px-3.5 text-sm placeholder:text-[#94A3B8]"
const labelClass = "text-[13px]/[19.5px] font-semibold text-[#314158]"

type ClubOption = {
  continent: string
  country: string
  league: string
  club: string
}

/** Sample pre-registered clubs for the UI prototype only — no activation emails are sent. */
const sampleClubs: ClubOption[] = [
  { continent: "Europe", country: "England", league: "Premier League", club: "Ashford Rovers FC" },
  { continent: "Europe", country: "England", league: "Championship", club: "Kingsmere United" },
  { continent: "Europe", country: "England", league: "League One", club: "Northgate Athletic" },
  { continent: "Europe", country: "Scotland", league: "Scottish Premiership", club: "Clydebank Academy FC" },
  { continent: "Europe", country: "Spain", league: "La Liga", club: "Valle Verde CF" },
  { continent: "Americas", country: "United States", league: "MLS", club: "Riverdale SC" },
  { continent: "Africa", country: "Ghana", league: "Premier League", club: "Accra Coastal FC" },
  { continent: "Asia", country: "Japan", league: "J1 League", club: "Sakura United" },
]

/** Mock Founding Club finder. Prototype only — shows toast instead of sending activation mail. */
export function FoundingClubsForm() {
  const [continent, setContinent] = useState<string>("")
  const [country, setCountry] = useState<string>("")
  const [league, setLeague] = useState<string>("")
  const [club, setClub] = useState<string>("")
  const [query, setQuery] = useState("")

  const continents = useMemo(() => [...new Set(sampleClubs.map((c) => c.continent))], [])
  const countries = useMemo(
    () => [...new Set(sampleClubs.filter((c) => !continent || c.continent === continent).map((c) => c.country))],
    [continent],
  )
  const leagues = useMemo(
    () =>
      [
        ...new Set(
          sampleClubs
            .filter((c) => (!continent || c.continent === continent) && (!country || c.country === country))
            .map((c) => c.league),
        ),
      ],
    [continent, country],
  )
  const clubs = useMemo(
    () =>
      sampleClubs.filter(
        (c) =>
          (!continent || c.continent === continent) &&
          (!country || c.country === country) &&
          (!league || c.league === league) &&
          (!query || c.club.toLowerCase().includes(query.toLowerCase())),
      ),
    [continent, country, league, query],
  )

  function requestActivation() {
    const selected = clubs.find((c) => c.club === club) ?? clubs[0]
    if (!selected) {
      toast.message("Select a club first (preview).")
      return
    }
    toast.message("Preview only", {
      description: `Activation code would be sent to the official email for ${selected.club}. No email is sent in this prototype.`,
    })
  }

  return (
    <Card className="gap-0 rounded-3xl border-[#E2E8F0] bg-white p-6 shadow-none sm:p-8">
      <div className="mb-5 flex items-start gap-3 rounded-2xl bg-primary/10 px-4 py-3 text-sm text-[#314158] ring-1 ring-primary/20">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        <p>
          Activation codes are sent to your club&apos;s official email address. Each code is single-use. This finder is a
          prototype — no emails are sent.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label className={labelClass}>Continent</Label>
          <Select
            value={continent || undefined}
            onValueChange={(value) => {
              setContinent(value)
              setCountry("")
              setLeague("")
              setClub("")
            }}
          >
            <SelectTrigger className={`${fieldClass} w-full text-[#0F172A] data-[size=default]:h-11`}>
              <SelectValue placeholder="Select continent" />
            </SelectTrigger>
            <SelectContent>
              {continents.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className={labelClass}>Country</Label>
          <Select
            value={country || undefined}
            onValueChange={(value) => {
              setCountry(value)
              setLeague("")
              setClub("")
            }}
          >
            <SelectTrigger className={`${fieldClass} w-full text-[#0F172A] data-[size=default]:h-11`}>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className={labelClass}>League</Label>
          <Select
            value={league || undefined}
            onValueChange={(value) => {
              setLeague(value)
              setClub("")
            }}
          >
            <SelectTrigger className={`${fieldClass} w-full text-[#0F172A] data-[size=default]:h-11`}>
              <SelectValue placeholder="Select league" />
            </SelectTrigger>
            <SelectContent>
              {leagues.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className={labelClass}>Club</Label>
          <Select value={club || undefined} onValueChange={setClub}>
            <SelectTrigger className={`${fieldClass} w-full text-[#0F172A] data-[size=default]:h-11`}>
              <SelectValue placeholder="Select club" />
            </SelectTrigger>
            <SelectContent>
              {clubs.map((item) => (
                <SelectItem key={item.club} value={item.club}>
                  {item.club}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="club-search" className={labelClass}>
            Search (closest match)
          </Label>
          <Input
            id="club-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a club name…"
            className={fieldClass}
          />
          {query && clubs.length > 0 ? (
            <ul className="mt-2 space-y-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 text-sm">
              {clubs.slice(0, 5).map((item) => (
                <li key={item.club}>
                  <button
                    type="button"
                    className="w-full rounded-lg px-3 py-2 text-left hover:bg-white"
                    onClick={() => {
                      setContinent(item.continent)
                      setCountry(item.country)
                      setLeague(item.league)
                      setClub(item.club)
                      setQuery(item.club)
                    }}
                  >
                    <span className="font-semibold text-[#0F172A]">{item.club}</span>
                    <span className="text-[#64748B]">
                      {" "}
                      · {item.league}, {item.country}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <Button type="button" className="mt-6 h-11 w-full rounded-xl" onClick={requestActivation}>
        Find your club
        <ArrowRight data-icon="inline-end" />
      </Button>
    </Card>
  )
}

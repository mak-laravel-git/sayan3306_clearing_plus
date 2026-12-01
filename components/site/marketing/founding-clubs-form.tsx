"use client"

import { ArrowRight } from "lucide-react"
import { FormEvent, useState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/content/site"

const countries = ["England", "Scotland", "Wales", "Northern Ireland", "Republic of Ireland", "Other"]
const leagueTiers = ["Tier 1", "Tier 2", "Tier 3", "Tier 4", "Tier 5", "Academy / Other"]

const fieldClass = "h-11 rounded-xl border-[#E2E8F0] bg-white px-3.5 text-sm placeholder:text-[#94A3B8]"
const labelClass = "text-[13px]/[19.5px] font-semibold text-[#314158]"

function Required() {
  return <span className="text-[#FF2056]"> *</span>
}

/** Founding Clubs application. Opens the visitor's email client (no pipeline yet), as before. */
export function FoundingClubsForm() {
  const [status, setStatus] = useState<"idle" | "ready">("idle")
  const [country, setCountry] = useState("England")
  const [leagueTier, setLeagueTier] = useState("Tier 1")

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!site.email) return
    const data = new FormData(event.currentTarget)
    const lines = [
      "Founding Clubs application",
      "",
      `Club name: ${String(data.get("clubName") || "")}`,
      `Country: ${country}`,
      `League tier: ${leagueTier}`,
      `Contact name: ${String(data.get("contactName") || "")}`,
      `Role: ${String(data.get("role") || "")}`,
      `Work email: ${String(data.get("workEmail") || "")}`,
      "",
      String(data.get("message") || ""),
    ]
    const subject = encodeURIComponent("Founding Clubs application")
    const body = encodeURIComponent(lines.join("\n"))
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setStatus("ready")
  }

  return (
    <Card className="gap-0 rounded-3xl border-[#E2E8F0] bg-white p-6 shadow-none sm:p-8">
      <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="clubName" className={labelClass}>
            <span>
              Club name
              <Required />
            </span>
          </Label>
          <Input id="clubName" name="clubName" required placeholder="e.g. Ashford Rovers FC" className={fieldClass} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="country" className={labelClass}>
            <span>
              Country
              <Required />
            </span>
          </Label>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger id="country" className={`${fieldClass} w-full text-[#0F172A] data-[size=default]:h-11`}>
              <SelectValue />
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
          <Label htmlFor="leagueTier" className={labelClass}>
            <span>
              League tier
              <Required />
            </span>
          </Label>
          <Select value={leagueTier} onValueChange={setLeagueTier}>
            <SelectTrigger id="leagueTier" className={`${fieldClass} w-full text-[#0F172A] data-[size=default]:h-11`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {leagueTiers.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contactName" className={labelClass}>
            <span>
              Contact name
              <Required />
            </span>
          </Label>
          <Input id="contactName" name="contactName" required placeholder="Full name" className={fieldClass} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="role" className={labelClass}>
            <span>
              Role at club
              <Required />
            </span>
          </Label>
          <Input id="role" name="role" required placeholder="e.g. Head of Recruitment" className={fieldClass} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="workEmail" className={labelClass}>
            <span>
              Work email
              <Required />
            </span>
          </Label>
          <Input id="workEmail" name="workEmail" type="email" required placeholder="name@club.com" className={fieldClass} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="message" className={labelClass}>
            Why would your club like to join?
          </Label>
          <Textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us about your recruitment approach…"
            className="min-h-[111px] rounded-xl border-[#E2E8F0] bg-white px-3.5 py-[11.2px] text-sm/[21.7px] placeholder:text-[#94A3B8]"
          />
        </div>
        <div className="sm:col-span-2">
          <Button
            type="submit"
            size="pill-lg"
            variant="pill"
            className="h-12 px-6 text-[15px]/[22.5px] shadow-[0_10px_30px_#3222C2]"
          >
            Submit application
            <ArrowRight className="size-4" aria-hidden />
          </Button>
          {status === "ready" ? (
            <p className="mt-3 text-sm text-[#45556C]" role="status">
              Opening your email client…
            </p>
          ) : null}
        </div>
      </form>
    </Card>
  )
}

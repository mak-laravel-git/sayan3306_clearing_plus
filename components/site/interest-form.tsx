"use client"

import { ArrowRight } from "lucide-react"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const labelCls = "text-[13px]/[19.5px] font-semibold text-[#314158]"
const inputCls = "h-11 rounded-xl border-[#E2E8F0] bg-white px-3.5 text-sm placeholder:text-[#94A3B8]"
const roles = ["Player", "Parent or guardian", "Club", "Employer", "Grassroots club", "Other"]

/** Short interest form: name, email, role, country. */
export function InterestForm({ email }: { email: string }) {
  const [role, setRole] = useState(roles[0])
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const from = String(data.get("email") ?? "").trim()
    const country = String(data.get("country") ?? "").trim()
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${from}\nRole: ${role}\nCountry: ${country}`)
    setSent(true)
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Register interest")}&body=${body}`
  }

  return (
    <form onSubmit={onSubmit}>
      <FieldGroup className="gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <Label htmlFor="interest-name" className={labelCls}>Full name</Label>
            <Input id="interest-name" name="name" required maxLength={100} autoComplete="name" className={inputCls} />
          </Field>
          <Field>
            <Label htmlFor="interest-email" className={labelCls}>Email</Label>
            <Input id="interest-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputCls} />
          </Field>
          <Field>
            <Label htmlFor="interest-role" className={labelCls}>I am a…</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger id="interest-role" className="h-[46px] w-full rounded-xl border-[#E2E8F0] bg-white px-4 text-sm text-[#0F172A]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((item) => (
                  <SelectItem key={item} value={item}>{item}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="interest-country" className={labelCls}>Country</Label>
            <Input id="interest-country" name="country" required maxLength={80} autoComplete="country-name" className={inputCls} />
          </Field>
        </div>
        <Button type="submit" variant="pill" size="pill-lg" glow className="w-fit px-6 text-[15px] shadow-[0_10px_30px_0_#3222C2]">
          Register interest
          <ArrowRight aria-hidden />
        </Button>
        {sent ? <p role="status" className="text-sm text-[#45556C]">Thank you. We will be in touch.</p> : null}
      </FieldGroup>
    </form>
  )
}

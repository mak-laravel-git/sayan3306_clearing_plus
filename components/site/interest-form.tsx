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
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setError(null)
    setBusy(true)

    try {
      const response = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), role, country: data.get("country") }),
      })

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { message?: string } | null
        setError(payload?.message ?? `We could not save that. Please email ${email}.`)
        return
      }

      form.reset()
      setSent(true)
    } catch {
      setError(`We could not save that. Please email ${email}.`)
    } finally {
      setBusy(false)
    }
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
        <Button type="submit" disabled={busy} variant="pill" size="pill-lg" glow className="w-fit px-6 text-[15px] shadow-[0_10px_30px_0_#0e8a4f]">
          Register interest
          <ArrowRight aria-hidden />
        </Button>
        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        {sent ? <p role="status" className="text-sm text-[#45556C]">Thank you. We will be in touch.</p> : null}
      </FieldGroup>
    </form>
  )
}

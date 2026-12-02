"use client"

import { ArrowRight } from "lucide-react"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const labelCls = "text-[13px]/[19.5px] font-semibold text-[#314158]"
const inputCls = "h-11 rounded-xl border-[#E2E8F0] bg-white px-3.5 text-sm placeholder:text-[#94A3B8]"

function Req() {
  return <span className="text-[#FF2056]">*</span>
}

const audiences = ["Player", "Parent or guardian", "Club", "Employer", "Media", "Other"]

export function ContactForm({ email }: { email: string }) {
  const [audience, setAudience] = useState(audiences[0])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const from = String(data.get("email") ?? "").trim()
    const subject = encodeURIComponent(String(data.get("subject") ?? "").trim() || `Message from ${name}`)
    const message = String(data.get("message") ?? "").trim()
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${from}> (${audience})`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={onSubmit}>
      <FieldGroup className="gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <Label htmlFor="contact-name" className={labelCls}>Full name <Req /></Label>
            <Input id="contact-name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={inputCls} />
          </Field>
          <Field>
            <Label htmlFor="contact-email" className={labelCls}>Email <Req /></Label>
            <Input id="contact-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" className={inputCls} />
          </Field>
          <Field>
            <Label htmlFor="contact-audience" className={labelCls}>I am a… <Req /></Label>
            <Select value={audience} onValueChange={setAudience}>
              <SelectTrigger id="contact-audience" className="h-[46px] w-full rounded-xl border-[#E2E8F0] bg-white px-4 text-sm text-[#0F172A]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {audiences.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="contact-subject" className={labelCls}>Subject <Req /></Label>
            <Input id="contact-subject" name="subject" required maxLength={150} placeholder="How can we help?" className={inputCls} />
          </Field>
        </div>
        <Field>
          <Label htmlFor="contact-message" className={labelCls}>Message <Req /></Label>
          <Textarea id="contact-message" name="message" required maxLength={5000} rows={6} placeholder="Write your message…" className="min-h-[154px] rounded-xl border-[#E2E8F0] bg-white px-3.5 py-3 text-sm placeholder:text-[#94A3B8]" />
        </Field>
        <Button type="submit" variant="pill" size="pill-lg" glow className="w-fit px-6 text-[15px] shadow-[0_10px_30px_0_#3222C2]">
          Send message
          <ArrowRight aria-hidden />
        </Button>
      </FieldGroup>
    </form>
  )
}

"use client"

import { ArrowRight } from "lucide-react"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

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
      <FieldGroup className="gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <Label htmlFor="contact-name">Full name *</Label>
            <Input id="contact-name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className="h-10" />
          </Field>
          <Field>
            <Label htmlFor="contact-email">Email *</Label>
            <Input id="contact-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" className="h-10" />
          </Field>
          <Field>
            <Label htmlFor="contact-audience">I am a... *</Label>
            <Select value={audience} onValueChange={setAudience}>
              <SelectTrigger id="contact-audience" className="h-10 w-full">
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
            <Label htmlFor="contact-subject">Subject *</Label>
            <Input id="contact-subject" name="subject" required maxLength={150} placeholder="How can we help?" className="h-10" />
          </Field>
        </div>
        <Field>
          <Label htmlFor="contact-message">Message *</Label>
          <Textarea id="contact-message" name="message" required maxLength={5000} rows={6} placeholder="Write your message..." />
        </Field>
        <Button type="submit" variant="pill" size="pill-lg" glow className="w-fit">
          Send message
          <ArrowRight aria-hidden />
        </Button>
      </FieldGroup>
    </form>
  )
}

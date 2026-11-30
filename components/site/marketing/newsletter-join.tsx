"use client"

import { FormEvent, useState } from "react"
import { Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { site } from "@/content/site"

export function NewsletterJoin() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "sent">("idle")

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim() || !site.email) return
    const subject = encodeURIComponent("Clearing+ updates")
    const body = encodeURIComponent(
      `Please add me to Clearing+ updates.\n\nEmail: ${email.trim()}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setStatus("sent")
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Label htmlFor="cp-newsletter-email" className="sr-only">
          Email for updates
        </Label>
        <Mail
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/40"
          aria-hidden
        />
        <Input
          id="cp-newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email for updates"
          className="min-h-11 rounded-full border-white/15 bg-white/5 pl-10 text-white placeholder:text-white/45"
        />
      </div>
      <Button
        type="submit"
        className="min-h-11 rounded-full bg-white px-6 font-semibold text-secondary shadow-[0_0_28px_rgba(255,255,255,0.35)] hover:bg-white/90"
      >
        Join
      </Button>
      {status === "sent" ? (
        <p className="sr-only" role="status">
          Opening your email client
        </p>
      ) : null}
    </form>
  )
}

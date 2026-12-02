"use client"

import Image from "next/image"
import { CheckCircle2, Clock3, Lock, Send, Shield, Users, type LucideIcon } from "lucide-react"

import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { Section } from "@/components/site/section"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"

const pointIcons: Record<string, LucideIcon> = {
  shield: Shield,
  lock: Lock,
  clock3: Clock3,
  users: Users,
}

export function HomePpm() {
  const { humanMiddle } = homePage

  return (
    <Section
      tone="transparent"
      className="overflow-hidden bg-[#F5F7FA]"
      innerClassName="grid max-w-[1280px] gap-14 px-4 py-16 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-32"
    >
      <SectionReveal>
        <Eyebrow>{humanMiddle.eyebrow}</Eyebrow>
        <h2 className="pt-4 font-display text-4xl/[1.03] font-extrabold tracking-[-0.035em] text-[#0B2646] md:text-5xl">
          {humanMiddle.heading}
        </h2>
        <p className="pt-5 text-lg/[29.25px] text-[#45556C]">{humanMiddle.lead}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {humanMiddle.points.map((point) => {
            const Icon = pointIcons[point.icon] ?? Shield
            return (
              <Card
                key={point.title}
                className="gap-0 rounded-2xl border-0 bg-white p-5 shadow-none ring-1 ring-[#E2E8F0]"
              >
                <Icon className="size-5 text-[#0B2646]" aria-hidden />
                <h3 className="pt-3 font-display text-base/6 font-bold text-[#0B2646]">{point.title}</h3>
                <p className="pt-1 text-sm/5 text-[#45556C]">{point.description}</p>
              </Card>
            )
          })}
        </div>
      </SectionReveal>

      <SectionReveal kind="right" className="relative">
        <div
          className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-[#3222C2]/40 via-[#3222C2]/5 to-transparent blur-[34px]"
          aria-hidden
        />
        <div className="relative overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-white shadow-[0_25px_50px_-12px_rgba(8,21,38,0.1)]">
          <div className="flex items-center gap-3 border-b border-[#F1F5F9] px-5 py-4">
            <Image
              src="/images/admin/sarah-okafor.jpg"
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm/5 font-bold text-[#0B2646]">{humanMiddle.chat.name}</p>
              <p className="text-xs/4 text-primary">● {humanMiddle.chat.role}</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F7FA] px-2.5 py-1 text-[11px]/[16.5px] font-semibold text-[#45556C]">
              <Lock className="size-3" aria-hidden />
              PPM-managed
            </span>
          </div>

          <div className="bg-[#F5F7FA]/60 p-5">
            <div className="flex justify-center">
              <span className="rounded-full bg-white px-3 py-1 text-[11px]/[16.5px] font-semibold text-[#62748E] ring-1 ring-[#E2E8F0]">
                {humanMiddle.chat.claim}
              </span>
            </div>
            {humanMiddle.chat.messages.map((message) => (
              <div
                key={message.text}
                className={cn("mt-3 flex", message.from === "player" && "justify-end")}
              >
                <p
                  className={cn(
                    "px-4 py-2.5 text-sm/[22.75px]",
                    message.from === "ppm"
                      ? "max-w-md rounded-[6px_16px_16px_16px] bg-white text-[#314158] ring-1 ring-[#E2E8F0]"
                      : "max-w-md rounded-[16px_6px_16px_16px] bg-[#0B2646] text-white",
                  )}
                >
                  {message.text}
                </p>
              </div>
            ))}
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#3222C2]/[0.16] px-3 py-2 text-xs/4 font-semibold text-[#0B2646]">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden />
              {humanMiddle.chat.status}
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-[#F1F5F9] p-3">
            <Input
              readOnly
              aria-label="Message preview"
              placeholder="Write a message…"
              className="h-11 flex-1 rounded-xl border-[#E2E8F0] bg-white px-3.5 text-sm placeholder:text-[#90A1B9]"
            />
            <Button type="button" size="icon-lg" tabIndex={-1} aria-label="Send" className="size-11 rounded-xl bg-[#0B2646] text-white hover:bg-[#0B2646]">
              <Send aria-hidden />
            </Button>
          </div>
        </div>
      </SectionReveal>
    </Section>
  )
}

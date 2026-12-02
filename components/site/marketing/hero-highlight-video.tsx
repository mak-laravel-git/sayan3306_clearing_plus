"use client"

import Image from "next/image"
import { Play, ShieldCheck } from "lucide-react"
import { useState } from "react"

import { VideoPlayerDialog } from "@/components/media/video-player-dialog"

type HeroHighlightVideoProps = {
  title: string
  subtitle: string
  posterSrc: string
  videoSrc: string
  videoType?: string
}

/** Sample-profile highlight row: thumbnail + play affordance opens a Video.js modal. */
export function HeroHighlightVideo({
  title,
  subtitle,
  posterSrc,
  videoSrc,
  videoType = "video/mp4",
}: HeroHighlightVideoProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="px-2 pb-2">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-3 rounded-xl bg-white/[0.07] p-2.5 text-left transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none"
        aria-label={`Play ${title}`}
      >
        <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg">
          <Image src={posterSrc} alt="" fill className="object-cover" sizes="80px" />
          <span className="absolute inset-0 flex items-center justify-center bg-[#081526]/40">
            <Play className="size-4 fill-white text-white" aria-hidden />
          </span>
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm/5 font-semibold text-white">{title}</span>
          <span className="block truncate text-xs/4 text-white/55">{subtitle}</span>
        </span>

        <ShieldCheck className="size-5 shrink-0 text-mist" aria-hidden />
        <span className="sr-only">Secured</span>
      </button>

      <VideoPlayerDialog
        open={open}
        onOpenChange={setOpen}
        src={videoSrc}
        type={videoType}
        poster={posterSrc}
        title={title}
      />
    </div>
  )
}

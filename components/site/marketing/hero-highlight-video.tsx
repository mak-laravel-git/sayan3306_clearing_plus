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

/**
 * Sample-profile highlight row: thumbnail + play affordance opens a Video.js modal.
 * The shield mark signals the clip is moderated / secured for club viewing.
 */
export function HeroHighlightVideo({
  title,
  subtitle,
  posterSrc,
  videoSrc,
  videoType = "video/mp4",
}: HeroHighlightVideoProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 flex w-full items-center gap-3 rounded-xl border border-white/10 bg-black/25 p-2.5 text-left transition-colors hover:border-white/20 hover:bg-black/35 focus-visible:ring-2 focus-visible:ring-cp-primary/50 focus-visible:outline-none"
        aria-label={`Play ${title}`}
      >
        <span className="relative size-12 shrink-0 overflow-hidden rounded-lg">
          <Image
            src={posterSrc}
            alt=""
            fill
            className="object-cover"
            sizes="48px"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="flex size-7 items-center justify-center rounded-full bg-white/95 text-cp-navy shadow-sm">
              <Play className="size-3.5 fill-current" aria-hidden />
            </span>
          </span>
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-white/90">{title}</span>
          <span className="mt-0.5 block truncate text-[0.7rem] text-white/50">{subtitle}</span>
        </span>

        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
          title="Secured · moderated for clubs"
        >
          <ShieldCheck className="size-4" aria-hidden />
          <span className="sr-only">Secured</span>
        </span>
      </button>

      <VideoPlayerDialog
        open={open}
        onOpenChange={setOpen}
        src={videoSrc}
        type={videoType}
        poster={posterSrc}
        title={title}
      />
    </>
  )
}

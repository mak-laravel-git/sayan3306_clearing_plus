import Image from "next/image"

import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { brand as brandFallback, type LogoDisplayMode } from "@/content/site"
import { cn } from "cn"

export type BrandLogoModel = {
  name: string
  tagline?: string | null
  logoUrl?: string | null
  displayMode?: LogoDisplayMode
}

type BrandLogoProps = {
  brand?: BrandLogoModel
  className?: string
  /** Override config; useful in compact chrome (e.g. mobile sheet). */
  showTagline?: boolean
  /** Override display mode from settings. */
  displayMode?: LogoDisplayMode
  /** `onDark` for footers / dark shells. */
  tone?: "default" | "onDark"
  priority?: boolean
  size?: "default" | "lg"
}

function resolveMode(mode?: LogoDisplayMode): LogoDisplayMode {
  return mode ?? brandFallback.displayMode ?? "logo_text"
}

function isLocalPublicPath(src: string) {
  return src.startsWith("/") && !src.startsWith("//") && !src.startsWith("/api/")
}

/**
 * Dynamic header/footer brand lockup driven by System Settings → General.
 * Modes: `logo` | `logo_text` (default) | `text`.
 * Layout for logo_text: mark left, site name + optional tagline right.
 */
export function BrandLogo({
  brand,
  className,
  showTagline = true,
  displayMode,
  tone = "default",
  priority,
  size = "default",
}: BrandLogoProps) {
  const name = brand?.name?.trim() || brandFallback.name
  const mode = resolveMode(displayMode ?? brand?.displayMode)
  const tagline = showTagline
    ? (brand?.tagline ?? brandFallback.tagline)?.trim() || null
    : null
  const logoSrc =
    brand?.logoUrl?.trim() ||
    (mode === "logo" || mode === "logo_text" ? brandFallback.logoSrc?.trim() || null : null)
  const large = size === "lg"
  const onDark = tone === "onDark"

  // No uploaded logo: show the official Clearing+ lockup (globe, wordmark and strapline in one file).
  if (!brand?.logoUrl?.trim() && mode !== "text") {
    return (
      <Link
        href="/"
        className={cn(
          "group inline-flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
          className,
        )}
        aria-label={`${name} home`}
      >
        <Image
          src={onDark ? "/images/brand/clearing-plus-logo-reverse.png" : "/images/brand/clearing-plus-logo.png"}
          alt={name}
          width={1280}
          height={176}
          priority={priority}
          className={cn("w-auto", large ? "h-12 sm:h-14" : "h-9 sm:h-10 xl:h-9 2xl:h-10")}
        />
      </Link>
    )
  }

  const showMark = (mode === "logo" || mode === "logo_text") && Boolean(logoSrc)
  const showWordmark = mode === "logo" && !logoSrc
  const showText = mode === "logo_text" || mode === "text" || showWordmark

  const nameClass = cn(
    "font-display font-bold tracking-tight leading-none",
    large ? "text-[2.4rem] sm:text-[2.9rem]" : "text-[1.6rem] sm:text-[2.1rem] xl:text-[1.75rem] 2xl:text-[2.1rem]",
    onDark ? "text-white" : "text-secondary",
  )
  const taglineClass = cn(
    "mt-1 font-medium leading-tight",
    large ? "text-[0.7rem] sm:text-xs" : "text-[0.65rem] sm:text-[0.7rem]",
    onDark ? "text-white/55" : "text-[#457B9C]",
  )

  const mark = showMark ? (
    <span
      className={cn(
        "relative shrink-0 overflow-visible",
        large ? "size-24 sm:size-28" : "size-16 sm:size-[5.5rem] xl:size-[4.75rem] 2xl:size-[5.5rem]",
      )}
    >
      {isLocalPublicPath(logoSrc!) ? (
        <Image
          src={logoSrc!}
          alt=""
          width={256}
          height={256}
          priority={priority}
          className="size-full object-contain"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- uploaded brand media may be remote/storage
        <img src={logoSrc!} alt="" className="size-full object-contain" />
      )}
    </span>
  ) : null

  const text = showText ? (
    <span className="flex min-w-0 flex-col justify-center">
      <span className={nameClass}>
        {name.endsWith("+") ? (
          <>
            {name.slice(0, -1)}
            <span className={onDark ? "text-white" : "text-primary"}>+</span>
          </>
        ) : (
          name
        )}
      </span>
      {tagline ? <span className={taglineClass}>{tagline}</span> : null}
    </span>
  ) : null

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        className,
      )}
      aria-label={`${name} home`}
    >
      {mark}
      {text}
    </Link>
  )
}

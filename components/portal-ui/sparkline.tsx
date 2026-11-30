import { useId } from "react"

import { cn } from "cn"

/** The 84x28 area line inside a stat card: a line and a fading fill from the same numbers. */
export function Sparkline({
  values,
  className,
  width = 84,
  height = 28,
}: {
  values: number[]
  className?: string
  width?: number
  height?: number
}) {
  const id = useId().replace(/:/g, "")

  if (values.length < 2) return null

  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const pad = 3
  const step = width / (values.length - 1)
  const points = values.map((v, i) => [i * step, height - pad - ((v - min) / span) * (height - pad * 2)] as const)
  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
  const area = `${line} L${width} ${height} L0 ${height} Z`

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={cn("shrink-0 text-primary", className)} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

import type { ReactNode } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function initialsOf(name: string): string {
  return name
    .replace(/\(.*?\)/g, "")
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

/** Avatar with initials, a name and one muted line under it. */
export function PersonCell({ name, subtitle, size = "default", trailing }: { name: string; subtitle?: ReactNode; size?: "sm" | "default" | "lg"; trailing?: ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar size={size}>
        <AvatarFallback className="bg-primary/10 font-semibold text-primary">{initialsOf(name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">
          {name} {trailing}
        </p>
        {subtitle ? <p className="truncate text-xs text-muted-foreground">{subtitle}</p> : null}
      </div>
    </div>
  )
}

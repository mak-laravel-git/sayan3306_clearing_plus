import type { ReactNode } from "react"

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "cn"

/** A white section of a dashboard: heading, optional description and badge/action on the right, then the body. */
export function Panel({
  title,
  description,
  action,
  children,
  className,
  contentClassName,
  flush = false,
}: {
  title?: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  contentClassName?: string
  /** Body without side padding (tables and lists that run edge to edge). */
  flush?: boolean
}) {
  return (
    <Card className={cn("gap-5", className)}>
      {title || action ? (
        <CardHeader>
          {title ? <CardTitle className="text-[15px]">{title}</CardTitle> : null}
          {description ? <CardDescription>{description}</CardDescription> : null}
          {action ? <CardAction>{action}</CardAction> : null}
        </CardHeader>
      ) : null}
      <CardContent className={cn(flush && "px-0", contentClassName)}>{children}</CardContent>
    </Card>
  )
}

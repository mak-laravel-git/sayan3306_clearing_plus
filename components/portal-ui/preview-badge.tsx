import { Badge } from "@/components/ui/badge"

/** Marks a screen or block that shows sample data until its backend exists. */
export function PreviewBadge({ className }: { className?: string }) {
  return (
    <Badge variant="warning" className={className}>
      Preview · sample data
    </Badge>
  )
}

import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Badge } from "@/components/ui/badge"

/** Shown next to a list that fell back to sample rows because the real list is empty. */
export function SampleBadge({ className }: { className?: string }) {
  return (
    <Badge variant="warning" className={className}>
      Sample data shown — no records yet
    </Badge>
  )
}

export { PreviewBadge }

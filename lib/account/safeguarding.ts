export const safeguardingCategories = {
  circumvention: "A club or agent made a direct approach",
  message: "Inappropriate message",
  pressure: "Pressure to sign or pay",
  welfare: "Welfare concern",
  general: "Something else",
} as const

export type SafeguardingCategory = keyof typeof safeguardingCategories
export type SafeguardingStatus = "open" | "in_review" | "closed"

export const safeguardingStatusLabels: Record<SafeguardingStatus, string> = {
  open: "Received",
  in_review: "In review",
  closed: "Closed",
}

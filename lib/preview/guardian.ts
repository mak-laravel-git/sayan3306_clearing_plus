/** Sample data for guardian screens that have no backend yet. Marked in the UI with <PreviewBadge />. */

export type PlayerProgressRow = {
  id: number
  label: string
  status: "Complete" | "In progress" | "Pending"
  updatedAt: string
  note?: string
}

export const playerProgress: PlayerProgressRow[] = [
  { id: 1, label: "Football profile verification", status: "Complete", updatedAt: "12 Mar 2026" },
  { id: 2, label: "Video uploads reviewed", status: "In progress", updatedAt: "10 Mar 2026", note: "2 of 3 clips approved" },
  { id: 3, label: "Claim CLM-2043 · Castleton Athletic", status: "In progress", updatedAt: "09 Mar 2026", note: "Family call scheduled" },
  { id: 4, label: "Job+ career assessment", status: "Pending", updatedAt: "03 Mar 2026" },
]

export const progressStats = {
  claimsActive: 2,
  videosApproved: 2,
  videosTotal: 3,
  verification: "Verified",
}

export type ClaimNotification = {
  id: string
  club: string
  stage: "Submitted" | "PPM Review" | "Approved" | "Player Discussion" | "Trial" | "Placement"
  updatedAt: string
  note: string
}

export const claimNotifications: ClaimNotification[] = [
  { id: "CLM-2043", club: "Castleton Athletic", stage: "Player Discussion", updatedAt: "Today", note: "Scholarship offer under discussion — family call Thursday 6:00pm." },
  { id: "CLM-2039", club: "Redbank Town Academy", stage: "PPM Review", updatedAt: "2 days ago", note: "PPM reviewing trial feedback." },
]

export type PpmConversation = {
  id: number
  name: string
  role: string
  lastMessage: string
  updatedAt: string
  unread: boolean
}

export const ppmConversations: PpmConversation[] = [
  { id: 1, name: "Priya Nair", role: "Placement Manager", lastMessage: "Sharing the trial schedule for next week.", updatedAt: "Yesterday", unread: true },
  { id: 2, name: "Daniel Reyes", role: "Placement Manager", lastMessage: "Consent form received, thank you.", updatedAt: "3 days ago", unread: false },
]

export type JobPlusConsentItem = {
  id: number
  title: string
  description: string
  status: "Approved" | "Action needed" | "Withdrawn"
}

export const jobPlusConsent: JobPlusConsentItem[] = [
  {
    id: 1,
    title: "Job+ career pathway",
    description: "Separate consent for non-football careers. Employers never see under-18 photos.",
    status: "Action needed",
  },
  {
    id: 2,
    title: "CV and skills sharing",
    description: "Share an anonymised CV summary with verified Job+ employers.",
    status: "Withdrawn",
  },
]

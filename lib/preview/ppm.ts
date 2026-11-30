/** Sample data for PPM screens that do not have a backend yet (marked with PreviewBadge on the page). */

export type PreviewThread = {
  id: string
  name: string
  role: "Player" | "Club" | "Guardian"
  lastMessage: string
  time: string
  unread: boolean
}

export const previewThreads: PreviewThread[] = [
  { id: "thr-1", name: "Jordan Ellis", role: "Player", lastMessage: "Thanks, I'll send the medical form today.", time: "09:42", unread: true },
  { id: "thr-2", name: "Ashford Rovers FC", role: "Club", lastMessage: "Can we move the trial to Thursday?", time: "Yesterday", unread: true },
  { id: "thr-3", name: "Noah Fischer", role: "Player", lastMessage: "Signed and returned the contract.", time: "Yesterday", unread: false },
  { id: "thr-4", name: "Dana Fischer (Guardian)", role: "Guardian", lastMessage: "Confirming consent for the trial.", time: "Mon", unread: false },
  { id: "thr-5", name: "Harbour Town FC", role: "Club", lastMessage: "Loved what we saw from Kai Mensah.", time: "Mon", unread: false },
]

export type PreviewTrial = {
  id: string
  player: string
  club: string
  date: string
  status: "Scheduled" | "Completed" | "Placed" | "Cancelled"
}

export const previewTrials: PreviewTrial[] = [
  { id: "TRL-301", player: "Jordan Ellis", club: "Ashford Rovers FC", date: "12 Mar 2026", status: "Scheduled" },
  { id: "TRL-298", player: "Kai Mensah", club: "Harbour Town FC", date: "08 Mar 2026", status: "Completed" },
  { id: "TRL-294", player: "Noah Fischer", club: "SV Rheinau", date: "02 Mar 2026", status: "Placed" },
  { id: "TRL-289", player: "Rhys Morgan", club: "Bramley City", date: "26 Feb 2026", status: "Cancelled" },
]

export type PreviewReportRow = {
  metric: string
  value: string
  change: string
}

export const previewReportRows: PreviewReportRow[] = [
  { metric: "Claims submitted", value: "128", change: "+12% MoM" },
  { metric: "Claims approved", value: "74", change: "+6% MoM" },
  { metric: "Trials completed", value: "41", change: "+3% MoM" },
  { metric: "Placements confirmed", value: "19", change: "+9% MoM" },
]

/** Sample data for player portal screens that don't have a backend yet. */

export type ClubHistoryEntry = {
  club: string
  level: string
  from: string
  to: string
}

export type AcademyHistoryEntry = {
  academy: string
  from: string
  to: string
  note: string
}

export type PlayerProfile = {
  position: string
  secondaryPosition: string
  preferredFoot: "Left" | "Right" | "Both"
  height: string
  weight: string
  dateOfBirth: string
  nationality: string
  currentClub: string
  bio: string
  stats: {
    appearances: number
    goals: number
    assists: number
    profileViews: number
    trend: number[]
  }
  clubHistory: ClubHistoryEntry[]
  academyHistory: AcademyHistoryEntry[]
}

export const playerProfile: PlayerProfile = {
  position: "Striker",
  secondaryPosition: "Right Wing",
  preferredFoot: "Right",
  height: "181 cm",
  weight: "74 kg",
  dateOfBirth: "12 Mar 2008",
  nationality: "England",
  currentClub: "Ashford Rovers FC (Academy U18)",
  bio: "Composed finisher with strong movement in the box. Captained the U18s this season and is looking for a clearing pathway into a professional academy.",
  stats: {
    appearances: 38,
    goals: 22,
    assists: 11,
    profileViews: 186,
    trend: [12, 18, 15, 22, 28, 24, 31],
  },
  clubHistory: [
    { club: "Ashford Rovers FC", level: "Academy U18", from: "2024", to: "Present" },
    { club: "Kingsmere United", level: "Academy U16", from: "2022", to: "2024" },
    { club: "Riverside Youth FC", level: "Grassroots", from: "2019", to: "2022" },
  ],
  academyHistory: [
    { academy: "Ashford Rovers FC Academy", from: "Sep 2024", to: "Present", note: "Full-time scholar, U18 squad captain" },
    { academy: "Kingsmere United Academy", from: "Sep 2022", to: "Jun 2024", note: "Part-time, development squad" },
  ],
}

export type VideoUpload = {
  id: string
  title: string
  category: string
  uploadedAt: string
  duration: string
  views: number
  status: "approved" | "pending" | "rejected"
}

export const videoUploads: VideoUpload[] = [
  {
    id: "vid-1",
    title: "Full match highlights vs Kingsmere United",
    category: "Match highlights",
    uploadedAt: "2 days ago",
    duration: "4:32",
    views: 312,
    status: "approved",
  },
  {
    id: "vid-2",
    title: "Training: Finishing patterns",
    category: "Training",
    uploadedAt: "Today",
    duration: "2:10",
    views: 0,
    status: "pending",
  },
  {
    id: "vid-3",
    title: "Season highlight reel 2025/26",
    category: "Highlight reel",
    uploadedAt: "1 week ago",
    duration: "6:48",
    views: 540,
    status: "approved",
  },
  {
    id: "vid-4",
    title: "Trial footage - Riverside Youth",
    category: "Trial footage",
    uploadedAt: "3 weeks ago",
    duration: "3:05",
    views: 88,
    status: "rejected",
  },
]

export type VerificationStep = {
  label: string
  description: string
  status: "verified" | "pending" | "action_required"
  updatedAt: string
}

export type VerificationStatus = {
  completed: number
  total: number
  steps: VerificationStep[]
}

export const verificationStatus: VerificationStatus = {
  completed: 3,
  total: 4,
  steps: [
    {
      label: "Photo ID",
      description: "Government-issued ID checked against your profile name and date of birth.",
      status: "verified",
      updatedAt: "Verified 1 week ago",
    },
    {
      label: "Age verification",
      description: "Date of birth confirmed from your uploaded ID.",
      status: "verified",
      updatedAt: "Verified 1 week ago",
    },
    {
      label: "Academy history",
      description: "Current and previous club affiliations confirmed with academy contacts.",
      status: "verified",
      updatedAt: "Verified 2 days ago",
    },
    {
      label: "Guardian release letter",
      description: "Required for players under 18 before clubs can view full profile details.",
      status: "action_required",
      updatedAt: "Awaiting upload",
    },
  ],
}

export type AvailableJob = {
  id: string
  club: string
  role: string
  location: string
  level: string
  posted: string
  summary: string
}

export const availableJobs: AvailableJob[] = [
  {
    id: "job-1",
    club: "Meridian Town FC",
    role: "Striker trial",
    location: "Leeds",
    level: "U18 Academy",
    posted: "2 days ago",
    summary: "Looking for a clinical forward to trial across pre-season friendlies.",
  },
  {
    id: "job-2",
    club: "Harford Albion",
    role: "Winger / attacking midfielder",
    location: "Bristol",
    level: "U19 Academy",
    posted: "5 days ago",
    summary: "Development squad opening following promotion to the regional league.",
  },
  {
    id: "job-3",
    club: "Northgate United",
    role: "Centre back",
    location: "Newcastle",
    level: "First team (semi-pro)",
    posted: "1 week ago",
    summary: "Semi-pro squad seeking defensive cover ahead of the second half of the season.",
  },
]

export type ClaimStage = "Submitted" | "PPM Review" | "Approved" | "Discussion" | "Trial" | "Placement"

export type PlayerClaim = {
  id: string
  club: string
  role: string
  stage: ClaimStage
  updatedAt: string
}

export const myClaims: PlayerClaim[] = [
  { id: "CLM-2051", club: "Ashford Rovers FC", role: "Trial invitation", stage: "PPM Review", updatedAt: "Today" },
  { id: "CLM-2040", club: "Kingsmere United", role: "Development squad", stage: "Discussion", updatedAt: "18 Feb 2026" },
  { id: "CLM-2032", club: "Meridian Town FC", role: "Striker trial", stage: "Trial", updatedAt: "12 Feb 2026" },
  { id: "CLM-1998", club: "Riverside Youth FC", role: "Grassroots pathway", stage: "Placement", updatedAt: "28 Jan 2026" },
  { id: "CLM-1960", club: "Harford Albion", role: "Winger trial", stage: "Submitted", updatedAt: "20 Jan 2026" },
]

export type PpmMessage = {
  id: string
  ppmName: string
  initials: string
  preview: string
  timestamp: string
  unread: boolean
}

export const ppmMessages: PpmMessage[] = [
  {
    id: "msg-1",
    ppmName: "Dana Whitfield (PPM)",
    initials: "DW",
    preview: "Ashford Rovers want to move your trial forward to next Thursday — let me know if that works.",
    timestamp: "10:24 AM",
    unread: true,
  },
  {
    id: "msg-2",
    ppmName: "Dana Whitfield (PPM)",
    initials: "DW",
    preview: "Uploaded the guardian release letter template for you to review.",
    timestamp: "Yesterday",
    unread: false,
  },
  {
    id: "msg-3",
    ppmName: "Marcus Oyelaran (PPM)",
    initials: "MO",
    preview: "Kingsmere United have asked for an update on your academy history verification.",
    timestamp: "2 days ago",
    unread: false,
  },
]

export type RegistrationStatus = {
  membershipStatus: "active" | "pending" | "expired"
  memberSince: string
  renewalDate: string
  membershipTier: string
  history: { label: string; date: string; status: "complete" | "pending" }[]
}

export const registrationStatus: RegistrationStatus = {
  membershipStatus: "active",
  memberSince: "Sep 2022",
  renewalDate: "1 Sep 2026",
  membershipTier: "Clearing+ Player",
  history: [
    { label: "Annual membership renewed", date: "1 Sep 2025", status: "complete" },
    { label: "Guardian consent re-confirmed", date: "3 Sep 2025", status: "complete" },
    { label: "ID verification refreshed", date: "14 Sep 2025", status: "complete" },
    { label: "Next renewal due", date: "1 Sep 2026", status: "pending" },
  ],
}

export type PaymentRecord = {
  id: string
  description: string
  date: string
  amount: string
  status: "paid" | "pending" | "failed"
}

export const paymentHistory: PaymentRecord[] = [
  { id: "PAY-3312", description: "Annual membership renewal", date: "1 Sep 2025", amount: "£49.00", status: "paid" },
  { id: "PAY-3298", description: "Highlight reel production fee", date: "14 Jul 2025", amount: "£15.00", status: "paid" },
  { id: "PAY-3240", description: "Guardian verification fee", date: "3 Sep 2024", amount: "£10.00", status: "paid" },
  { id: "PAY-3201", description: "Late renewal surcharge", date: "9 Sep 2024", amount: "£5.00", status: "failed" },
  { id: "PAY-3188", description: "Annual membership renewal", date: "1 Sep 2024", amount: "£49.00", status: "pending" },
]

export type JobPlusCareer = {
  id: string
  title: string
  company: string
  location: string
  type: string
  applicationStatus: "not_applied" | "applied" | "interviewing" | "offer"
}

export const jobPlusCareers: JobPlusCareer[] = [
  {
    id: "jp-1",
    title: "Sports Coaching Apprentice",
    company: "Ashford Rovers Community Trust",
    location: "Ashford",
    type: "Apprenticeship",
    applicationStatus: "applied",
  },
  {
    id: "jp-2",
    title: "Leisure Centre Assistant",
    company: "Active Leeds",
    location: "Leeds",
    type: "Part-time",
    applicationStatus: "not_applied",
  },
  {
    id: "jp-3",
    title: "Sports Science Placement Year",
    company: "Northgate University",
    location: "Newcastle",
    type: "Placement",
    applicationStatus: "interviewing",
  },
]

export type JobPlusCvStatus = {
  uploaded: boolean
  fileName: string
  lastUpdated: string
  reviewStatus: "approved" | "pending" | "needs_changes"
}

export const jobPlusCvStatus: JobPlusCvStatus = {
  uploaded: true,
  fileName: "CV_2026_PlayerProfile.pdf",
  lastUpdated: "3 weeks ago",
  reviewStatus: "approved",
}

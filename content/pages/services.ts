/** Clearing+ services / programmes page (theme-aligned; no dedicated design twin). */
export type Service = {
  slug: string
  title: string
  short: string
  description: readonly string[]
  deliverables: readonly string[]
}

export const services: readonly Service[] = [
  {
    slug: "player-clearing",
    title: "Player clearing",
    short: "Controlled discovery for released academy players aged 16+ with PPM-mediated Claims.",
    description: [
      "Players build a consented football profile. Verified clubs can shortlist and submit Claims without seeing private contact details or documents.",
      "A Player Placement Manager reviews credibility, mediates discussions, and records Accept / Hold / Decline outcomes.",
    ],
    deliverables: [
      "Verified player profiles with guardian consent where required",
      "Claim pipeline with audit history",
      "Private document vault for platform staff only",
    ],
  },
  {
    slug: "club-membership",
    title: "Club membership",
    short: "Verified clubs, founding benefits, and Claim credits without a cash wallet.",
    description: [
      "Clubs activate with a secure code, complete 2FA, and operate under anti-circumvention terms.",
      "Founding clubs may receive promotional Claim credit with a clear expiry — shown on the club dashboard, never as withdrawable cash.",
    ],
    deliverables: [
      "Official-email activation and verification",
      "Claim credit balance and expiry display",
      "Staff roles for Club Admin and Club User",
    ],
  },
  {
    slug: "job-plus-pathway",
    title: "Job+ career pathway",
    short: "Optional non-football careers for eligible Clearing+ players — employers live on Job+.",
    description: [
      "Players opt in with separate Job+ terms. CVs are human-reviewed before employers see them.",
      "Employers never contact candidates directly until a JPM introduction is authorised.",
    ],
    deliverables: [
      "Opt-in and guardian Job+ consent",
      "Available Jobs view inside the player workspace",
      "JPM-managed introductions on Job+",
    ],
  },
  {
    slug: "safeguarding",
    title: "Safeguarding & audit",
    short: "Welfare-first controls, moderated media, and platform-wide audit logs.",
    description: [
      "Under-18 visibility requires guardian approval. Videos are moderated before clubs see them.",
      "Platform Admin can review safeguarding cases, consent status, and auditable actions.",
    ],
    deliverables: [
      "Guardian consent workflows",
      "Video moderation queue",
      "Safeguarding case tracking",
    ],
  },
]

export const servicesPage = {
  title: "What Clearing+ provides",
  intro:
    "Clearing+ is a private football recruitment clearing platform. These programmes describe how players, clubs, guardians and employers interact — always with placement managers in the middle.",
  approach: [
    {
      title: "Welfare first",
      body: "No default direct club–player contact. PPM mediation and consent gates protect young athletes.",
    },
    {
      title: "Verified participants",
      body: "Players, clubs and employers pass eligibility checks before live discovery or hiring tools open.",
    },
    {
      title: "Auditable outcomes",
      body: "Claims, placements, fees and safeguarding actions leave a trail the platform can review.",
    },
  ],
}

export const servicesFaq = {
  heading: "Common questions",
  items: [
    {
      question: "Is Clearing+ a public job board?",
      answer: "No. It is a private clearing service for released academy players and verified clubs.",
    },
    {
      question: "Where do employers work?",
      answer: "UK employers use Job+ (jobplus.academy). Players opt in from Clearing+.",
    },
    {
      question: "Do clubs see player contact details?",
      answer: "Not by default. A PPM mediates Claims and authorised contact.",
    },
  ],
}

import type { DocumentRow, GuardianLinkRow } from "@/lib/account/api";

/** Sample data for player portal screens that don't have a backend yet. */

export type ClubHistoryEntry = {
  club: string;
  level: string;
  from: string;
  to: string;
};

export type AcademyHistoryEntry = {
  academy: string;
  from: string;
  to: string;
  note: string;
};

export type PlayerProfile = {
  position: string;
  secondaryPosition: string;
  preferredFoot: "Left" | "Right" | "Both";
  height: string;
  weight: string;
  dateOfBirth: string;
  nationality: string;
  releasingClub: string;
  releaseDate: string;
  nominatedGrassrootsClub: string;
  bio: string;
  stats: {
    appearances: number;
    goals: number;
    assists: number;
    profileViews: number;
    trend: number[];
  };
  clubHistory: ClubHistoryEntry[];
  academyHistory: AcademyHistoryEntry[];
};

export const playerProfile: PlayerProfile = {
  position: "Striker",
  secondaryPosition: "Right Wing",
  preferredFoot: "Right",
  height: "181 cm",
  weight: "74 kg",
  dateOfBirth: "12 Mar 2008",
  nationality: "England",
  releasingClub: "Kingsmere United Academy (Founding Club Member)",
  releaseDate: "30 Jun 2025",
  nominatedGrassrootsClub: "Riverside Youth FC",
  bio: "Composed finisher with strong movement in the box. Captained the U18s this season and is looking for a clearing pathway into a professional academy.",
  stats: {
    appearances: 38,
    goals: 22,
    assists: 11,
    profileViews: 186,
    trend: [12, 18, 15, 22, 28, 24, 31],
  },
  clubHistory: [
    {
      club: "Ashford Rovers FC",
      level: "Academy U18",
      from: "2024",
      to: "Present",
    },
    {
      club: "Kingsmere United",
      level: "Academy U16",
      from: "2022",
      to: "2024",
    },
    {
      club: "Riverside Youth FC",
      level: "Grassroots",
      from: "2019",
      to: "2022",
    },
  ],
  academyHistory: [
    {
      academy: "Ashford Rovers FC Academy",
      from: "Sep 2024",
      to: "Present",
      note: "Full-time scholar, U18 squad captain",
    },
    {
      academy: "Kingsmere United Academy",
      from: "Sep 2022",
      to: "Jun 2024",
      note: "Part-time, development squad",
    },
  ],
};

export type VideoUpload = {
  id: string;
  title: string;
  category: string;
  uploadedAt: string;
  duration: string;
  views: number;
  status: "approved" | "pending" | "rejected";
};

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
    duration: "4:12",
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
];

export type VerificationStep = {
  label: string;
  description: string;
  status: "verified" | "pending" | "action_required";
  updatedAt: string;
};

export type VerificationStatus = {
  completed: number;
  total: number;
  steps: VerificationStep[];
};

export const verificationStatus: VerificationStatus = {
  completed: 4,
  total: 5,
  steps: [
    {
      label: "Photo ID",
      description:
        "Government-issued ID checked against your profile name and date of birth.",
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
      description:
        "Current and previous club affiliations confirmed with academy contacts.",
      status: "verified",
      updatedAt: "Verified 2 days ago",
    },
    {
      label: "Club release letter",
      description:
        "Required for all players. Issued by the club that released you.",
      status: "verified",
      updatedAt: "Verified 3 days ago",
    },
    {
      label: "Guardian consent",
      description:
        "Required for players under 18 before clubs can view full profile details.",
      status: "action_required",
      updatedAt: "Awaiting guardian",
    },
  ],
};

export type AvailableJob = {
  id: string;
  club: string;
  role: string;
  location: string;
  level: string;
  posted: string;
  summary: string;
};

export const availableJobs: AvailableJob[] = [
  {
    id: "job-1",
    club: "Meridian Town FC",
    role: "Striker trial",
    location: "Leeds",
    level: "U18 Academy",
    posted: "2 days ago",
    summary:
      "Looking for a clinical forward to trial across pre-season friendlies.",
  },
  {
    id: "job-2",
    club: "Harford Albion",
    role: "Winger / attacking midfielder",
    location: "Bristol",
    level: "U19 Academy",
    posted: "5 days ago",
    summary:
      "Development squad opening following promotion to the regional league.",
  },
  {
    id: "job-3",
    club: "Northgate United",
    role: "Centre back",
    location: "Newcastle",
    level: "First team (semi-pro)",
    posted: "1 week ago",
    summary:
      "Semi-pro squad seeking defensive cover ahead of the second half of the season.",
  },
];

export type ClaimStage =
  | "Submitted"
  | "PPM Review"
  | "Approved"
  | "Discussion"
  | "Trial & Club Negotiations"
  | "Placement";

export type PlayerDecision =
  "Accepted" | "Held — up to 7 days" | "Declined" | null;

export type PlayerClaim = {
  id: string;
  club: string;
  role: string;
  stage: ClaimStage;
  updatedAt: string;
  decision: PlayerDecision;
  decisionAt?: string;
  /** Date the player must decide by (14 days; one Hold of up to 7 days). */
  decisionDeadline?: string;
};

export const myClaims: PlayerClaim[] = [
  {
    id: "CLM-2051",
    club: "Ashford Rovers FC",
    role: "Trial invitation",
    stage: "PPM Review",
    updatedAt: "Today",
    decision: null,
    decisionDeadline: "Decide within 14 days of approval",
  },
  {
    id: "CLM-2040",
    club: "Kingsmere United",
    role: "Development squad",
    stage: "Discussion",
    updatedAt: "18 Feb 2026",
    decision: "Held — up to 7 days",
    decisionAt: "18 Feb 2026",
    decisionDeadline: "Hold ends 25 Feb 2026",
  },
  {
    id: "CLM-2032",
    club: "Meridian Town FC",
    role: "Striker trial",
    stage: "Trial & Club Negotiations",
    updatedAt: "12 Feb 2026",
    decision: "Accepted",
    decisionAt: "11 Feb 2026",
  },
  {
    id: "CLM-1998",
    club: "Riverside Youth FC",
    role: "Grassroots pathway",
    stage: "Placement",
    updatedAt: "28 Jan 2026",
    decision: "Accepted",
    decisionAt: "20 Jan 2026",
  },
  {
    id: "CLM-1960",
    club: "Harford Albion",
    role: "Winger trial",
    stage: "Submitted",
    updatedAt: "20 Jan 2026",
    decision: null,
  },
];

export type PpmMessage = {
  id: string;
  ppmName: string;
  initials: string;
  preview: string;
  timestamp: string;
  unread: boolean;
};

export const ppmMessages: PpmMessage[] = [
  {
    id: "msg-1",
    ppmName: "Sarah Okafor (PPM)",
    initials: "SO",
    preview:
      "Ashford Rovers want to move your trial forward to next Thursday — let me know if that works.",
    timestamp: "10:24 AM",
    unread: true,
  },
  {
    id: "msg-2",
    ppmName: "Sarah Okafor (PPM)",
    initials: "SO",
    preview: "Uploaded the guardian release letter template for you to review.",
    timestamp: "Yesterday",
    unread: false,
  },
  {
    id: "msg-3",
    ppmName: "Sarah Okafor (PPM)",
    initials: "SO",
    preview:
      "Kingsmere United have asked for an update on your academy history verification.",
    timestamp: "2 days ago",
    unread: false,
  },
];

export type RegistrationStatus = {
  membershipStatus: "active" | "pending" | "expired";
  memberSince: string;
  renewalDate: string;
  membershipTier: string;
  history: { label: string; date: string; status: "complete" | "pending" }[];
};

export const registrationStatus: RegistrationStatus = {
  membershipStatus: "active",
  memberSince: "Jul 2025",
  renewalDate: "14 Jan 2027",
  membershipTier: "£24.99 – your releasing club is a Founding Club Member",
  history: [
    {
      label: "Annual Player Registration Admin Fee paid",
      date: "1 Sep 2025",
      status: "complete",
    },
    {
      label: "Guardian consent re-confirmed",
      date: "3 Sep 2025",
      status: "complete",
    },
    {
      label: "ID verification refreshed",
      date: "14 Sep 2025",
      status: "complete",
    },
    {
      label: "Renewal due",
      date: "14 Jan 2027",
      status: "pending",
    },
  ],
};

export type PaymentRecord = {
  id: string;
  description: string;
  date: string;
  amount: string;
  status: "paid" | "pending" | "failed" | "refunded";
};

export const paymentHistory: PaymentRecord[] = [
  {
    id: "PAY-3312",
    description: "Annual Player Registration Admin Fee (releasing club is a Founding Club Member)",
    date: "1 Sep 2025",
    amount: "£24.99",
    status: "paid",
  },
  {
    id: "PAY-3188",
    description: "Annual Player Registration Admin Fee (renewal)",
    date: "14 Jan 2027",
    amount: "£24.99",
    status: "pending",
  },
  {
    id: "PAY-3101",
    description: "Refund: registration not approved (sample)",
    date: "20 Aug 2025",
    amount: "-£24.99",
    status: "refunded",
  },
];

export type JobPlusCareer = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  applicationStatus: "not_applied" | "applied" | "interviewing" | "offer";
};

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
];

export type JobPlusCvStatus = {
  uploaded: boolean;
  fileName: string;
  lastUpdated: string;
  reviewStatus: "approved" | "pending" | "needs_changes";
};

export const jobPlusCvStatus: JobPlusCvStatus = {
  uploaded: true,
  fileName: "CV_2026_PlayerProfile.pdf",
  lastUpdated: "3 weeks ago",
  reviewStatus: "approved",
};

/* ------------------------------------------------------------------ */
/* Richer sample data for the finished player screens                  */
/* ------------------------------------------------------------------ */

export const sampleDocuments: DocumentRow[] = [
  {
    id: -1,
    type: "id",
    name: "passport-jordan-ellis.pdf",
    size: 1_204_000,
    status: "clean",
    uploaded_at: "2026-02-14T10:12:00Z",
    keep_until: "2026-05-15T00:00:00Z",
  },
  {
    id: -2,
    type: "release_letter",
    name: "release-letter-ashford-rovers.pdf",
    size: 412_000,
    status: "pending_scan",
    uploaded_at: "2026-03-09T16:40:00Z",
    keep_until: "2026-06-07T00:00:00Z",
  },
  {
    id: -3,
    type: "id",
    name: "provisional-licence-scan.jpg",
    size: 2_880_000,
    status: "rejected",
    uploaded_at: "2026-01-22T08:05:00Z",
    keep_until: "2026-04-22T00:00:00Z",
  },
  {
    id: -4,
    type: "release_letter",
    name: "release-letter-kingsmere.png",
    size: 960_000,
    status: "clean",
    uploaded_at: "2025-12-02T13:30:00Z",
    keep_until: "2026-03-02T00:00:00Z",
  },
];

export const sampleGuardianLinks: GuardianLinkRow[] = [
  {
    id: -1,
    email: "claire.ellis@example.com",
    status: "accepted",
    invited_at: "2026-01-12T09:00:00Z",
    expires_at: null,
    consent_given: true,
  },
  {
    id: -2,
    email: "marcus.ellis@example.com",
    status: "invited",
    invited_at: "2026-03-10T11:20:00Z",
    expires_at: "2026-03-12T11:20:00Z",
    consent_given: false,
  },
  {
    id: -3,
    email: "nan.ellis@example.com",
    status: "expired",
    invited_at: "2026-02-01T18:00:00Z",
    expires_at: "2026-02-03T18:00:00Z",
    consent_given: false,
  },
];

export type ProfileAttribute = { label: string; value: number };

export const profileAttributes: ProfileAttribute[] = [
  { label: "Finishing", value: 88 },
  { label: "Off the ball movement", value: 84 },
  { label: "Pace", value: 79 },
  { label: "First touch", value: 76 },
  { label: "Aerial ability", value: 68 },
  { label: "Work rate", value: 82 },
];

export const profileCompletion = [
  { label: "Personal details", done: true },
  { label: "Positions and attributes", done: true },
  { label: "Club and academy history", done: true },
  { label: "Profile photo", done: true },
  { label: "Highlight video approved", done: true },
  { label: "Second highlight video", done: false },
  { label: "Coach reference", done: false },
];

export type JobBoardEntry = AvailableJob & {
  type: "Trial" | "Scholarship" | "Contract";
  spots: number;
  deadline: string;
  requirements: string[];
};

export const jobBoard: JobBoardEntry[] = [
  {
    ...availableJobs[0],
    type: "Trial",
    spots: 3,
    deadline: "30 Mar 2026",
    requirements: ["Born 2007 or 2008", "Verified profile", "Highlight video"],
  },
  {
    ...availableJobs[1],
    type: "Scholarship",
    spots: 2,
    deadline: "05 Apr 2026",
    requirements: ["Left or right winger", "Guardian consent on file"],
  },
  {
    ...availableJobs[2],
    type: "Contract",
    spots: 1,
    deadline: "12 Apr 2026",
    requirements: ["Available immediately", "6 ft or taller preferred"],
  },
  {
    id: "job-4",
    club: "Oakham Athletic",
    role: "Goalkeeper",
    location: "Nottingham",
    level: "U17 Academy",
    posted: "1 week ago",
    summary:
      "Shot-stopper wanted for a ball-playing academy side with a full-time coaching staff.",
    type: "Trial",
    spots: 1,
    deadline: "02 Apr 2026",
    requirements: ["Verified profile", "Match footage"],
  },
  {
    id: "job-5",
    club: "Westbury Rangers",
    role: "Central midfielder",
    location: "Bath",
    level: "U18 Academy",
    posted: "2 weeks ago",
    summary:
      "Box-to-box midfielder for a possession-based side playing in the regional youth league.",
    type: "Scholarship",
    spots: 2,
    deadline: "15 Apr 2026",
    requirements: ["Verified profile", "Academy reference"],
  },
  {
    id: "job-6",
    club: "Castleton Athletic",
    role: "Full back",
    location: "Sheffield",
    level: "U19 Academy",
    posted: "2 weeks ago",
    summary:
      "Attack-minded full back to join a squad pushing for promotion next season.",
    type: "Trial",
    spots: 2,
    deadline: "20 Apr 2026",
    requirements: ["Verified profile", "Pace metrics"],
  },
];

export const claimPipeline: ClaimStage[] = [
  "Submitted",
  "PPM Review",
  "Approved",
  "Discussion",
  "Trial & Club Negotiations",
  "Placement",
];

export const claimNotes: Record<string, string> = {
  "CLM-2051":
    "Your PPM is checking the club's offer against your pathway plan.",
  "CLM-2040": "Family call booked with the club's academy manager.",
  "CLM-2032":
    "Trial week confirmed. Kit and travel details are in your messages.",
  "CLM-1998": "Placement confirmed. Welcome to the club.",
  "CLM-1960": "Submitted and waiting for a PPM to pick this up.",
};

export type ThreadMessage = {
  id: string;
  from: "me" | "ppm";
  text: string;
  time: string;
};
export type PpmThread = {
  id: string;
  ppmName: string;
  role: string;
  unread: boolean;
  preview: string;
  timestamp: string;
  messages: ThreadMessage[];
};

export const ppmThreads: PpmThread[] = [
  {
    id: "t1",
    ppmName: "Sarah Okafor",
    role: "Senior PPM",
    unread: true,
    preview: "Ashford Rovers want to move your trial forward to next Thursday.",
    timestamp: "10:24",
    messages: [
      {
        id: "a",
        from: "ppm",
        text: "Morning Jordan. Good news: Ashford Rovers have confirmed they want to see you again.",
        time: "10:18",
      },
      {
        id: "b",
        from: "ppm",
        text: "They would like to move your trial forward to next Thursday at 4pm. Does that work with college?",
        time: "10:24",
      },
      {
        id: "c",
        from: "me",
        text: "Thursday works. I finish at 2:30 so I can be there early.",
        time: "10:31",
      },
      {
        id: "d",
        from: "ppm",
        text: "Perfect, I will confirm with the club and send the kit list this afternoon.",
        time: "10:33",
      },
    ],
  },
  {
    id: "t2",
    ppmName: "Sarah Okafor",
    role: "PPM",
    unread: false,
    preview: "Kingsmere United asked for an update on your academy history.",
    timestamp: "Mon",
    messages: [
      {
        id: "a",
        from: "ppm",
        text: "Kingsmere United have asked for an update on your academy history verification.",
        time: "Mon 14:02",
      },
      {
        id: "b",
        from: "me",
        text: "It was verified on Friday. Can you share the confirmation with them?",
        time: "Mon 14:20",
      },
      {
        id: "c",
        from: "ppm",
        text: "Done. I have sent them the verified summary.",
        time: "Mon 14:45",
      },
    ],
  },
  {
    id: "t3",
    ppmName: "Clearing+ Support",
    role: "Platform",
    unread: false,
    preview: "Your release letter has been received and is being checked.",
    timestamp: "Sat",
    messages: [
      {
        id: "a",
        from: "ppm",
        text: "Your release letter has been received and is being checked. This usually takes one working day.",
        time: "Sat 09:10",
      },
    ],
  },
];

export type Invoice = {
  id: string;
  description: string;
  issued: string;
  amount: string;
  method: string;
};

export const playerInvoices: Invoice[] = [
  {
    id: "INV-8841",
    description: "Annual Player Registration Admin Fee 2025/26",
    issued: "1 Sep 2025",
    amount: "£24.99",
    method: "Visa ending 4242",
  },
];

export const paymentTrend = [0, 0, 24.99, 0, 0, 24.99, 0];

export type ProfileSection = {
  id: string;
  title: string;
  description: string;
  complete: boolean;
};

export const profileSections: ProfileSection[] = [
  {
    id: "photo",
    title: "Profile photo",
    description: "A clear head-and-shoulders photo, no sunglasses.",
    complete: true,
  },
  {
    id: "physical",
    title: "Physical details",
    description: "Height, weight and preferred foot.",
    complete: true,
  },
  {
    id: "positions",
    title: "Positions",
    description: "Primary and secondary positions.",
    complete: true,
  },
  {
    id: "bio",
    title: "Biography",
    description: "Two or three sentences in your own words.",
    complete: true,
  },
  {
    id: "reference",
    title: "Coach reference",
    description: "A short reference from your current coach.",
    complete: false,
  },
];

/** Sample library capped at 5 clips (platform rule). Durations are labels only. */
export const videoLibrary: VideoUpload[] = [
  ...videoUploads,
  {
    id: "vid-5",
    title: "Set-piece finishing compilation",
    category: "Training",
    uploadedAt: "1 month ago",
    duration: "1:52",
    views: 74,
    status: "approved",
  },
];

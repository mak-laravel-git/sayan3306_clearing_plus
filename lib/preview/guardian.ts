import type { GuardedPlayer } from "@/lib/account/api";

/** Sample data for guardian screens that have no backend yet. Marked in the UI with <PreviewBadge />. */

export type PlayerProgressRow = {
  id: number;
  label: string;
  status: "Complete" | "In progress" | "Pending";
  updatedAt: string;
  note?: string;
};

export const playerProgress: PlayerProgressRow[] = [
  {
    id: 1,
    label: "Football profile verification",
    status: "Complete",
    updatedAt: "12 Mar 2026",
  },
  {
    id: 2,
    label: "Video uploads reviewed",
    status: "In progress",
    updatedAt: "10 Mar 2026",
    note: "2 of 3 clips approved",
  },
  {
    id: 3,
    label: "Claim CLM-2043 · Castleton Athletic",
    status: "In progress",
    updatedAt: "09 Mar 2026",
    note: "Family call scheduled",
  },
  {
    id: 4,
    label: "Job+ career assessment",
    status: "Pending",
    updatedAt: "03 Mar 2026",
  },
];

export const progressStats = {
  claimsActive: 2,
  videosApproved: 2,
  videosTotal: 3,
  verification: "Verified",
};

export type ClaimNotification = {
  id: string;
  club: string;
  stage:
    | "Submitted"
    | "PPM Review"
    | "Approved"
    | "Player Discussion"
    | "Trial"
    | "Placement";
  updatedAt: string;
  note: string;
};

export const claimNotifications: ClaimNotification[] = [
  {
    id: "CLM-2043",
    club: "Castleton Athletic",
    stage: "Player Discussion",
    updatedAt: "Today",
    note: "Scholarship offer under discussion — family call Thursday 6:00pm.",
  },
  {
    id: "CLM-2039",
    club: "Redbank Town Academy",
    stage: "PPM Review",
    updatedAt: "2 days ago",
    note: "PPM reviewing trial feedback.",
  },
];

export type PpmConversation = {
  id: number;
  name: string;
  role: string;
  lastMessage: string;
  updatedAt: string;
  unread: boolean;
};

export const ppmConversations: PpmConversation[] = [
  {
    id: 1,
    name: "Sarah Okafor",
    role: "Placement Manager",
    lastMessage: "Sharing the trial schedule for next week.",
    updatedAt: "Yesterday",
    unread: true,
  },
  {
    id: 2,
    name: "Sarah Okafor",
    role: "Placement Manager",
    lastMessage: "Consent form received, thank you.",
    updatedAt: "3 days ago",
    unread: false,
  },
];

export type JobPlusConsentItem = {
  id: number;
  title: string;
  description: string;
  status: "Approved" | "Action needed" | "Withdrawn";
};

export const jobPlusConsent: JobPlusConsentItem[] = [
  {
    id: 1,
    title: "Job+ career pathway",
    description:
      "Separate consent for non-football careers. Employers never see under-18 photos.",
    status: "Action needed",
  },
  {
    id: 2,
    title: "CV and skills sharing",
    description: "Share an anonymised CV summary with verified Job+ employers.",
    status: "Withdrawn",
  },
];

export const sampleGuardedPlayers: GuardedPlayer[] = [
  {
    id: -1,
    name: "Jordan Ellis",
    consent_given: true,
    visible: true,
    linked_at: "2026-01-12T09:00:00Z",
  },
  {
    id: -2,
    name: "Maya Ellis",
    consent_given: false,
    visible: false,
    linked_at: "2026-02-20T15:30:00Z",
  },
];

export const consentScopes = [
  {
    id: "profile",
    label: "Football profile",
    description:
      "Name, photo, positions and career history shown to verified clubs.",
    enabled: true,
  },
  {
    id: "video",
    label: "Highlight videos",
    description: "Approved videos can be watched by verified club scouts.",
    enabled: true,
  },
  {
    id: "contact",
    label: "Contact through PPM",
    description: "Clubs reach your child only through their placement manager.",
    enabled: true,
  },
  {
    id: "jobplus",
    label: "Job+ careers",
    description: "Separate consent for non-football career opportunities.",
    enabled: false,
  },
];

export const consentHistory = [
  {
    id: 1,
    date: "12 Jan 2026",
    player: "Jordan Ellis",
    action: "Consent given",
    by: "You",
  },
  {
    id: 2,
    date: "03 Feb 2026",
    player: "Jordan Ellis",
    action: "Video consent confirmed",
    by: "You",
  },
  {
    id: 3,
    date: "20 Feb 2026",
    player: "Maya Ellis",
    action: "Linked as guardian",
    by: "Maya Ellis",
  },
  {
    id: 4,
    date: "01 Mar 2026",
    player: "Jordan Ellis",
    action: "Job+ consent withdrawn",
    by: "You",
  },
];

export const safeguardingCategories = [
  "Contact from outside the platform",
  "A club or agent approached my child directly",
  "Inappropriate message",
  "Pressure to sign or pay",
  "Welfare of my child",
  "Something else",
];

export const safeguardingContacts = [
  {
    name: "Alastair Reid · Safeguarding lead",
    detail: "safeguarding@clearingplus.example · replies within 24 hours",
  },
  { name: "NSPCC helpline", detail: "0808 800 5000 · free, 24 hours" },
  { name: "Emergency", detail: "999 if a child is in immediate danger" },
];

export const pastReports = [
  {
    id: "SG-0412",
    date: "02 Feb 2026",
    summary: "Unknown number messaged Jordan about a trial",
    status: "Resolved",
  },
  {
    id: "SG-0431",
    date: "27 Feb 2026",
    summary: "Club asked for payment before a trial",
    status: "In review",
  },
];

export type GuardianThread = {
  id: number;
  name: string;
  role: string;
  unread: boolean;
  updatedAt: string;
  messages: { id: number; from: "me" | "ppm"; text: string; time: string }[];
};

export const guardianThreads: GuardianThread[] = [
  {
    id: 1,
    name: "Sarah Okafor",
    role: "Placement Manager",
    unread: true,
    updatedAt: "Yesterday",
    messages: [
      {
        id: 1,
        from: "ppm",
        text: "Hello, I am sharing the trial schedule for next week so you can plan travel.",
        time: "Tue 16:02",
      },
      {
        id: 2,
        from: "me",
        text: "Thank you. Can you confirm who will accompany Jordan on the day?",
        time: "Tue 16:20",
      },
      {
        id: 3,
        from: "ppm",
        text: "A club welfare officer meets the players at the gate. I will send her details.",
        time: "Tue 16:31",
      },
    ],
  },
  {
    id: 2,
    name: "Sarah Okafor",
    role: "Placement Manager",
    unread: false,
    updatedAt: "3 days ago",
    messages: [
      {
        id: 1,
        from: "ppm",
        text: "Consent form received, thank you.",
        time: "Sat 10:12",
      },
      {
        id: 2,
        from: "me",
        text: "Great. Please tell us if anything else is needed.",
        time: "Sat 10:30",
      },
    ],
  },
];

export const guardianClaims = [
  ...claimNotifications,
  {
    id: "CLM-2021",
    club: "Northgate United",
    stage: "Trial" as const,
    updatedAt: "1 week ago",
    note: "Trial day completed. Feedback expected within five days.",
  },
  {
    id: "CLM-2004",
    club: "Harford Albion",
    stage: "Submitted" as const,
    updatedAt: "2 weeks ago",
    note: "Waiting for a PPM to pick this claim up.",
  },
  {
    id: "CLM-1987",
    club: "Oakham Athletic",
    stage: "Placement" as const,
    updatedAt: "1 month ago",
    note: "Placement confirmed. Welcome pack sent to the family.",
  },
];

export const claimStages: ClaimNotification["stage"][] = [
  "Submitted",
  "PPM Review",
  "Approved",
  "Player Discussion",
  "Trial",
  "Placement",
];

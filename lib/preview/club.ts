import type { ClubMember } from "@/lib/clubs/types";

/**
 * Sample data for Club dashboard screens that have no backend yet. Every page
 * that reads from here must show a PreviewBadge — none of this is real.
 */

export type PreviewClaim = {
  id: string;
  player: string;
  club: string;
  stage:
    | "Submitted"
    | "PPM Review"
    | "Approved"
    | "Discussion"
    | "Trial"
    | "Placement";
  decision: "Accepted" | "Hold" | "Declined" | "Awaiting player";
  contractType: "Scholarship" | "Professional" | "Semi-professional";
  proposedLength: string;
  proposedValue: string;
  updated: string;
};

export const previewClaims: PreviewClaim[] = [
  {
    id: "CLM-2051",
    player: "Jordan Ellis",
    club: "Ashford Rovers FC",
    stage: "Discussion",
    decision: "Hold",
    contractType: "Scholarship",
    proposedLength: "2 years",
    proposedValue: "£18,000 first year",
    updated: "10 Mar 2026",
  },
  {
    id: "CLM-2050",
    player: "Kai Mensah",
    club: "Ashford Rovers FC",
    stage: "Approved",
    decision: "Accepted",
    contractType: "Professional",
    proposedLength: "3 years",
    proposedValue: "£42,000 first year",
    updated: "05 Mar 2026",
  },
  {
    id: "CLM-2040",
    player: "Oskar Lindqvist",
    club: "Ashford Rovers FC",
    stage: "Trial",
    decision: "Awaiting player",
    contractType: "Semi-professional",
    proposedLength: "1 year",
    proposedValue: "£12,000 first year",
    updated: "21 Feb 2026",
  },
  {
    id: "CLM-2032",
    player: "Theo Asante",
    club: "Ashford Rovers FC",
    stage: "PPM Review",
    decision: "Awaiting player",
    contractType: "Professional",
    proposedLength: "2 years",
    proposedValue: "£28,000 first year",
    updated: "15 Feb 2026",
  },
];

export const claimsByStage: { stage: PreviewClaim["stage"]; count: number }[] =
  [
    { stage: "Submitted", count: 0 },
    { stage: "PPM Review", count: 1 },
    { stage: "Approved", count: 1 },
    { stage: "Discussion", count: 1 },
    { stage: "Trial", count: 1 },
    { stage: "Placement", count: 0 },
  ];

export type PreviewPlayer = {
  id: string;
  name: string;
  age: number;
  nation: string;
  foot: "Left" | "Right";
  positions: string;
  initials: string;
};

export const previewPlayers: PreviewPlayer[] = [
  {
    id: "p1",
    name: "Kai Mensah",
    age: 18,
    nation: "England",
    foot: "Left",
    positions: "CM / CAM",
    initials: "KM",
  },
  {
    id: "p2",
    name: "Theo Asante",
    age: 19,
    nation: "England",
    foot: "Right",
    positions: "CB",
    initials: "TA",
  },
  {
    id: "p3",
    name: "Noah Fischer",
    age: 20,
    nation: "Germany",
    foot: "Left",
    positions: "LW / LM",
    initials: "NF",
  },
  {
    id: "p4",
    name: "Jordan Ellis",
    age: 17,
    nation: "England",
    foot: "Right",
    positions: "ST",
    initials: "JE",
  },
];

export type PreviewShortlistEntry = PreviewPlayer & {
  addedOn: string;
  note: string;
};

export const previewShortlist: PreviewShortlistEntry[] = [
  { ...previewPlayers[0], addedOn: "02 Mar 2026", note: "Trial invite sent" },
  { ...previewPlayers[1], addedOn: "24 Feb 2026", note: "Awaiting PPM review" },
  {
    ...previewPlayers[2],
    addedOn: "11 Feb 2026",
    note: "Watching — next window",
  },
];

export type PreviewStaffEntry = {
  id: string;
  name: string;
  role: string;
  department: string;
  initials: string;
  status: "Active" | "On leave";
};

export const previewStaffDirectory: PreviewStaffEntry[] = [
  {
    id: "s1",
    name: "Helen Cole",
    role: "Head of Recruitment · Club Admin",
    department: "Academy",
    initials: "HC",
    status: "Active",
  },
  {
    id: "s2",
    name: "Daniel Cole",
    role: "Academy Manager · Club Admin",
    department: "Academy",
    initials: "DC",
    status: "Active",
  },
  {
    id: "s3",
    name: "Mia Thornton",
    role: "Welfare Officer · Club User",
    department: "Safeguarding",
    initials: "MT",
    status: "Active",
  },
  {
    id: "s4",
    name: "Ben Osei",
    role: "Scout — Midlands · Club User",
    department: "Recruitment",
    initials: "BO",
    status: "On leave",
  },
];

export type PreviewMessage = {
  id: string;
  from: string;
  role: string;
  preview: string;
  time: string;
  unread: boolean;
};

export const previewMessages: PreviewMessage[] = [
  {
    id: "m1",
    from: "Sarah Okafor",
    role: "Senior PPM",
    preview:
      "Kai's trial is confirmed for the 19th — can you send over kit sizes?",
    time: "09:14",
    unread: true,
  },
  {
    id: "m2",
    from: "Sarah Okafor",
    role: "Senior PPM",
    preview: "Claim CLM-2050 has been approved, invoice is on its way.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "m3",
    from: "Clearing+ Team",
    role: "Platform",
    preview: "Your Founding Club credit has been applied to invoice INV-1032.",
    time: "2 days ago",
    unread: false,
  },
];

export type PreviewInvoice = {
  id: string;
  description: string;
  amount: string;
  status: "Paid" | "Due" | "Overdue";
  date: string;
};

export const previewInvoices: PreviewInvoice[] = [
  {
    id: "INV-1040",
    description:
      "Monthly Claim Invoice — Mar 2026 (CLM-2050 £100 + CLM-2051 £100 − £100 Claim credit)",
    amount: "£100.00",
    status: "Due",
    date: "01 Mar 2026",
  },
  {
    id: "INV-1021",
    description:
      "League licence fee — Championship £3,000 · Founding licence credit −£3,000",
    amount: "£0.00",
    status: "Paid",
    date: "02 Feb 2026",
  },
  {
    id: "INV-1032",
    description: "Monthly Claim Invoice — Feb 2026 (CLM-2040 £100)",
    amount: "£100.00",
    status: "Paid",
    date: "01 Feb 2026",
  },
];

export type PreviewVerificationItem = {
  label: string;
  status: "Verified" | "In review" | "Action needed";
  detail: string;
};

export const previewVerification: PreviewVerificationItem[] = [
  {
    label: "National association affiliation number",
    status: "Verified",
    detail: "Confirmed with the national association registry",
  },
  {
    label: "Official email domain",
    status: "Verified",
    detail: "Matches the club's website",
  },
  {
    label: "Safeguarding policy",
    status: "In review",
    detail: "Submitted 2 Mar 2026, awaiting review",
  },
  {
    label: "Facilities check",
    status: "Action needed",
    detail: "Upload latest ground safety certificate",
  },
];

export type PreviewSettingEntry = {
  label: string;
  description: string;
  enabled: boolean;
};

export const previewSettings: PreviewSettingEntry[] = [
  {
    label: "Email notifications",
    description: "Claim updates, trial confirmations and invoices",
    enabled: true,
  },
  {
    label: "SMS alerts for new Claims",
    description: "Text the primary contact when a Claim is submitted",
    enabled: false,
  },
  {
    label: "Public shortlist visibility",
    description: "Let your PPM see shortlist notes from other clubs",
    enabled: false,
  },
  {
    label: "Weekly digest",
    description: "A Monday summary of Claims, trials and messages",
    enabled: true,
  },
];

export type PreviewMembershipRow = {
  item: string;
  status: string;
  updated: string;
};

export const previewMembershipRows: PreviewMembershipRow[] = [
  {
    item: "League licence fee — Championship £3,000",
    status: "Invoiced",
    updated: "Full fee shown",
  },
  {
    item: "Founding licence credit −£3,000",
    status: "Applied",
    updated: "First-year offset",
  },
  {
    item: "£100 Claim credit",
    status: "Available",
    updated: "Expires 60 days from activation",
  },
  {
    item: "Founding Welfare licence",
    status: "Active",
    updated: "Activated · deadline 28 Jan 2027",
  },
  {
    item: "Claim credit (first approved Claim)",
    status: "Granted",
    updated: "Applied 05 Mar 2026",
  },
  {
    item: "League affiliation fee",
    status: "Current",
    updated: "Paid Feb 2026",
  },
];

export const sampleMembers: ClubMember[] = [
  {
    id: -1,
    name: "Helen Cole",
    email: "helen.cole@ashfordrovers.example",
    role: "club_admin",
    role_label: "Club Admin",
    is_owner: true,
    status: "active",
    two_factor_enabled: true,
    joined_at: "2025-09-02T09:00:00Z",
    invited_at: null,
  },
  {
    id: -2,
    name: "Daniel Cole",
    email: "daniel.cole@ashfordrovers.example",
    role: "club_admin",
    role_label: "Club Admin",
    is_owner: false,
    status: "active",
    two_factor_enabled: true,
    joined_at: "2025-09-10T09:00:00Z",
    invited_at: null,
  },
  {
    id: -3,
    name: "Mia Thornton",
    email: "mia.thornton@ashfordrovers.example",
    role: "club_user",
    role_label: "Club User",
    is_owner: false,
    status: "active",
    two_factor_enabled: false,
    joined_at: "2025-11-04T09:00:00Z",
    invited_at: null,
  },
  {
    id: -4,
    name: "Ben Osei",
    email: "ben.osei@ashfordrovers.example",
    role: "club_user",
    role_label: "Club User",
    is_owner: false,
    status: "invited",
    two_factor_enabled: false,
    joined_at: null,
    invited_at: "2026-03-08T09:00:00Z",
  },
];

export const rolePermissions: {
  permission: string;
  admin: boolean;
  user: boolean;
}[] = [
  { permission: "Search players and shortlist", admin: true, user: true },
  { permission: "Submit and track Claims", admin: true, user: true },
  { permission: "Message the PPM", admin: true, user: true },
  { permission: "Edit club profile", admin: true, user: false },
  { permission: "Invite and remove people", admin: true, user: false },
  { permission: "Accept Club Terms", admin: true, user: false },
  { permission: "View invoices and credits", admin: true, user: false },
];

export type SearchPlayer = PreviewPlayer & {
  position: "Goalkeeper" | "Defender" | "Midfielder" | "Forward";
  club: string;
  height: string;
  verified: boolean;
  goals: number;
  summary: string;
};

export const searchPlayers: SearchPlayer[] = [
  {
    ...previewPlayers[0],
    position: "Midfielder",
    club: "Riverside Youth FC",
    height: "176 cm",
    verified: true,
    goals: 9,
    summary:
      "Left-footed playmaker who sets the tempo and threads passes between the lines.",
  },
  {
    ...previewPlayers[1],
    position: "Defender",
    club: "Kingsmere United",
    height: "187 cm",
    verified: true,
    goals: 3,
    summary:
      "Commanding centre back, strong in the air and comfortable on the ball.",
  },
  {
    ...previewPlayers[2],
    position: "Forward",
    club: "Harford Albion",
    height: "179 cm",
    verified: true,
    goals: 14,
    summary:
      "Quick left winger who cuts inside and shoots early with either foot.",
  },
  {
    ...previewPlayers[3],
    position: "Forward",
    club: "Ashford Rovers FC",
    height: "181 cm",
    verified: true,
    goals: 22,
    summary:
      "Composed striker with sharp movement in the box and a clinical first touch.",
  },
  {
    id: "p5",
    name: "Luca Romano",
    age: 18,
    nation: "Italy",
    foot: "Right",
    positions: "RB / RWB",
    initials: "LR",
    position: "Defender",
    club: "Westbury Rangers",
    height: "174 cm",
    verified: true,
    goals: 2,
    summary:
      "Overlapping full back with the engine to cover the whole right flank.",
  },
  {
    id: "p6",
    name: "Josh Whitaker",
    age: 19,
    nation: "England",
    foot: "Right",
    positions: "GK",
    initials: "JW",
    position: "Goalkeeper",
    club: "Oakham Athletic",
    height: "192 cm",
    verified: false,
    goals: 0,
    summary:
      "Commanding shot-stopper who plays out from the back with confidence.",
  },
];

export const verificationProgress = { done: 2, total: 4 };

export type ClubThread = {
  id: string;
  name: string;
  role: string;
  unread: boolean;
  updatedAt: string;
  messages: { id: string; from: "me" | "ppm"; text: string; time: string }[];
};

export const clubThreads: ClubThread[] = [
  {
    id: "c1",
    name: "Sarah Okafor",
    role: "Senior PPM",
    unread: true,
    updatedAt: "09:14",
    messages: [
      {
        id: "a",
        from: "ppm",
        text: "Kai's trial is confirmed for the 19th. Can you send over kit sizes?",
        time: "09:14",
      },
      {
        id: "b",
        from: "me",
        text: "Medium shirt and shorts, size 9 boots. We will have a welfare officer at the gate.",
        time: "09:28",
      },
      {
        id: "c",
        from: "ppm",
        text: "Perfect, I will pass that to the family today.",
        time: "09:31",
      },
    ],
  },
  {
    id: "c2",
    name: "Sarah Okafor",
    role: "Senior PPM",
    unread: false,
    updatedAt: "Yesterday",
    messages: [
      {
        id: "a",
        from: "ppm",
        text: "Claim CLM-2050 has been approved, invoice is on its way.",
        time: "Yesterday 15:20",
      },
    ],
  },
  {
    id: "c3",
    name: "Clearing+ Team",
    role: "Platform",
    unread: false,
    updatedAt: "2 days ago",
    messages: [
      {
        id: "a",
        from: "ppm",
        text: "Your Founding Club credit has been applied to invoice INV-1032.",
        time: "Mon 11:05",
      },
    ],
  },
];

export const paymentSummary = {
  paidYear: "£950.00",
  trend: [2, 4, 3, 6, 5, 8, 9],
};

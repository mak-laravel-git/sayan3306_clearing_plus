/**
 * Sample data for admin screens that have no backend yet (see app/(admin)/admin/**).
 * Every screen using this file renders a `PreviewBadge` so it reads as illustrative, not live.
 */

import type {
  AdminDataRequest,
  AdminEmployer,
  AdminGuardianLink,
  AdminSafeguarding,
  PpmAssignmentRow,
} from "@/lib/account/api";

export type ClaimRow = {
  id: string;
  player: string;
  club: string;
  stage: string;
  opened: string;
  status: "Open" | "Review" | "Closed";
};
export const claimsSample: ClaimRow[] = [
  {
    id: "CLM-2051",
    player: "Jordan Ellis",
    club: "Ashford Rovers FC",
    stage: "Trial invitation",
    opened: "02 Nov 2026",
    status: "Open",
  },
  {
    id: "CLM-2049",
    player: "Alicia Boateng",
    club: "Kingsmere United",
    stage: "PPM review",
    opened: "28 Oct 2026",
    status: "Review",
  },
  {
    id: "CLM-2044",
    player: "Tom Baxter",
    club: "Northgate Athletic",
    stage: "Discussion",
    opened: "21 Oct 2026",
    status: "Open",
  },
  {
    id: "CLM-2040",
    player: "Kai Mensah",
    club: "Kingsmere United",
    stage: "Placement",
    opened: "18 Oct 2026",
    status: "Closed",
  },
  {
    id: "CLM-2033",
    player: "Dan Oyelaran",
    club: "Southpoint FC",
    stage: "Approved",
    opened: "09 Oct 2026",
    status: "Open",
  },
];

export type CountryRow = {
  country: string;
  players: number;
  clubs: number;
  claims: number;
  growth: string;
};
export const countryReportsSample: CountryRow[] = [
  { country: "England", players: 1142, clubs: 64, claims: 28, growth: "+8.4%" },
  { country: "Scotland", players: 318, clubs: 19, claims: 7, growth: "+4.1%" },
  { country: "Wales", players: 201, clubs: 11, claims: 4, growth: "+2.9%" },
  {
    country: "Republic of Ireland",
    players: 276,
    clubs: 14,
    claims: 6,
    growth: "+6.7%",
  },
  { country: "Nigeria", players: 409, clubs: 24, claims: 18, growth: "+14.2%" },
];

export type FoundingClubRow = {
  club: string;
  tier: string;
  deadline: string;
  benefit: string;
  status: "Confirmed" | "Pending" | "Invite sent" | "Activated";
  inviteEmail: string;
};
export const foundingClubsSample: FoundingClubRow[] = [
  {
    club: "Ashford Rovers FC",
    tier: "Founding Welfare",
    deadline: "28 Jan 2027",
    benefit: "Licence credit = first-year fee · £100 Claim credit",
    status: "Activated",
    inviteEmail: "office@ashfordrovers.example",
  },
  {
    club: "Kingsmere United",
    tier: "Founding Welfare",
    deadline: "28 Jan 2027",
    benefit: "Licence credit = first-year fee · £100 Claim credit",
    status: "Confirmed",
    inviteEmail: "admin@kingsmere.example",
  },
  {
    club: "Northgate Athletic",
    tier: "Founding Welfare",
    deadline: "28 Jan 2027",
    benefit: "Licence credit = first-year fee · £100 Claim credit",
    status: "Invite sent",
    inviteEmail: "ops@northgate.example",
  },
  {
    club: "Southpoint FC",
    tier: "Founding Welfare",
    deadline: "28 Jan 2027",
    benefit: "Licence credit = first-year fee · £100 Claim credit",
    status: "Pending",
    inviteEmail: "hello@southpoint.example",
  },
];

export type GrassrootsRow = {
  period: string;
  placementFee: string;
  allocation: string;
  nominatedClub: string;
  player: string;
  status: "Allocated" | "Pending payment";
};
export const grassrootsSample: GrassrootsRow[] = [
  {
    period: "Q4 2026",
    placementFee: "£62,400",
    allocation: "£3,120",
    nominatedClub: "Ashford Youth Academy",
    player: "Kai Mensah",
    status: "Allocated",
  },
  {
    period: "Q3 2026",
    placementFee: "£58,900",
    allocation: "£2,945",
    nominatedClub: "Kingsmere Community FC",
    player: "Noah Fischer",
    status: "Allocated",
  },
  {
    period: "Q2 2026",
    placementFee: "£51,200",
    allocation: "£2,560",
    nominatedClub: "Northgate Grassroots Trust",
    player: "Jordan Ellis",
    status: "Allocated",
  },
  {
    period: "Q1 2026",
    placementFee: "£44,800",
    allocation: "£2,240",
    nominatedClub: "Southpoint Junior League",
    player: "Theo Asante",
    status: "Pending payment",
  },
];

export type HireRow = {
  candidate: string;
  employer: string;
  role: string;
  placed: string;
  fee: string;
};
export const hiresSample: HireRow[] = [
  {
    candidate: "Michael Udoh",
    employer: "Horizon Sports Media",
    role: "Performance Analyst",
    placed: "14 Nov 2026",
    fee: "£1,200",
  },
  {
    candidate: "Grace Lindqvist",
    employer: "Pitchside Group",
    role: "Commercial Executive",
    placed: "02 Nov 2026",
    fee: "£950",
  },
  {
    candidate: "Omar Farouk",
    employer: "Ashford Rovers FC",
    role: "Youth Coach",
    placed: "24 Oct 2026",
    fee: "£800",
  },
  {
    candidate: "Leah Mensah",
    employer: "Clearing+ Partners",
    role: "Operations Coordinator",
    placed: "11 Oct 2026",
    fee: "£700",
  },
];

export type InvoiceRow = {
  id: string;
  billedTo: string;
  issued: string;
  amount: string;
  status: "Paid" | "Due" | "Overdue";
};
export const invoicesSample: InvoiceRow[] = [
  {
    id: "INV-10298",
    billedTo: "Ashford Rovers FC",
    issued: "01 Nov 2026",
    amount: "£1,450.00",
    status: "Paid",
  },
  {
    id: "INV-10301",
    billedTo: "Kingsmere United",
    issued: "05 Nov 2026",
    amount: "£980.00",
    status: "Due",
  },
  {
    id: "INV-10287",
    billedTo: "Northgate Athletic",
    issued: "18 Oct 2026",
    amount: "£620.00",
    status: "Overdue",
  },
  {
    id: "INV-10276",
    billedTo: "Horizon Sports Media",
    issued: "09 Oct 2026",
    amount: "£1,200.00",
    status: "Paid",
  },
];

export type CvRow = {
  candidate: string;
  role: string;
  submitted: string;
  reviewer: string;
  status: "Approved" | "Pending" | "Changes requested";
};
export const jobPlusCvSample: CvRow[] = [
  {
    candidate: "Michael Udoh",
    role: "Performance Analyst",
    submitted: "12 Nov 2026",
    reviewer: "Sarah Okafor",
    status: "Approved",
  },
  {
    candidate: "Grace Lindqvist",
    role: "Commercial Executive",
    submitted: "10 Nov 2026",
    reviewer: "Sarah Okafor",
    status: "Pending",
  },
  {
    candidate: "Leah Mensah",
    role: "Operations Coordinator",
    submitted: "08 Nov 2026",
    reviewer: "Dele Osei",
    status: "Changes requested",
  },
];

export type PaymentRow = {
  id: string;
  payer: string;
  method: string;
  date: string;
  amount: string;
  status: "Settled" | "Pending" | "Failed";
};
export const paymentsSample: PaymentRow[] = [
  {
    id: "PAY-5521",
    payer: "Ashford Rovers FC",
    method: "Card",
    date: "05 Nov 2026",
    amount: "£1,450.00",
    status: "Settled",
  },
  {
    id: "PAY-5519",
    payer: "Jordan Ellis",
    method: "Direct debit",
    date: "04 Nov 2026",
    amount: "£24.00",
    status: "Settled",
  },
  {
    id: "PAY-5515",
    payer: "Kingsmere United",
    method: "Bank transfer",
    date: "01 Nov 2026",
    amount: "£980.00",
    status: "Pending",
  },
  {
    id: "PAY-5502",
    payer: "Southpoint FC",
    method: "Card",
    date: "27 Oct 2026",
    amount: "£620.00",
    status: "Failed",
  },
];

export type PlacementRow = {
  player: string;
  club: string;
  position: string;
  date: string;
  fee: string;
};
export const placementsSample: PlacementRow[] = [
  {
    player: "Kai Mensah",
    club: "Kingsmere United",
    position: "Right back",
    date: "18 Oct 2026",
    fee: "£1,800",
  },
  {
    player: "Dan Oyelaran",
    club: "Southpoint FC",
    position: "Striker",
    date: "02 Oct 2026",
    fee: "£2,200",
  },
  {
    player: "Tariq Bello",
    club: "Ashford Rovers FC",
    position: "Midfielder",
    date: "21 Sep 2026",
    fee: "£1,500",
  },
];

export type RegistrationRow = {
  player: string;
  guardian: string;
  stage: string;
  submitted: string;
  status: "Verified" | "Pending" | "Flagged";
};
export const registrationsSample: RegistrationRow[] = [
  {
    player: "Jordan Ellis",
    guardian: "n/a (18+)",
    stage: "Identity check",
    submitted: "11 Nov 2026",
    status: "Pending",
  },
  {
    player: "Alicia Boateng",
    guardian: "Grace Boateng",
    stage: "Guardian consent",
    submitted: "09 Nov 2026",
    status: "Pending",
  },
  {
    player: "Tom Baxter",
    guardian: "n/a (18+)",
    stage: "Complete",
    submitted: "28 Oct 2026",
    status: "Verified",
  },
  {
    player: "Sam Whitlock",
    guardian: "n/a (18+)",
    stage: "Document review",
    submitted: "22 Oct 2026",
    status: "Flagged",
  },
];

export type RevenueRow = {
  month: string;
  clearingPlus: number;
  jobPlus: number;
};
export const revenueTrendSample: RevenueRow[] = [
  { month: "Jun", clearingPlus: 14200, jobPlus: 3800 },
  { month: "Jul", clearingPlus: 15800, jobPlus: 4100 },
  { month: "Aug", clearingPlus: 16950, jobPlus: 4600 },
  { month: "Sep", clearingPlus: 18100, jobPlus: 5200 },
  { month: "Oct", clearingPlus: 19450, jobPlus: 5700 },
  { month: "Nov", clearingPlus: 21200, jobPlus: 6300 },
];
export const revenueMixSample = [
  { label: "Player registration fees", value: 48 },
  { label: "Job+ commissions", value: 27 },
  { label: "Club subscriptions", value: 16 },
  { label: "Placement fees", value: 9 },
];

export type CircumventionRow = {
  id: string;
  party: string;
  type: string;
  reported: string;
  owner: string;
  status: "Open" | "Investigating" | "Closed";
};
export const circumventionSample: CircumventionRow[] = [
  {
    id: "CIR-19",
    party: "Ashford Rovers FC",
    type: "Direct approach admitted in chat",
    reported: "11 Mar 2026",
    owner: "Alastair Reid",
    status: "Open",
  },
  {
    id: "CIR-17",
    party: "Horizon Sports Media",
    type: "Off-platform CV request",
    reported: "09 Mar 2026",
    owner: "Priya Shah",
    status: "Investigating",
  },
  {
    id: "CIR-12",
    party: "Northgate Athletic",
    type: "WhatsApp after Claim declined",
    reported: "01 Mar 2026",
    owner: "Alastair Reid",
    status: "Closed",
  },
];

export type RegisterInterestRow = {
  id: string;
  name: string;
  email: string;
  interest: "Player" | "Club" | "Parent" | "Employer";
  submitted: string;
  status: "New" | "Contacted" | "Converted";
};
export const registerInterestSample: RegisterInterestRow[] = [
  {
    id: "RI-301",
    name: "Elena Vargas",
    email: "elena.vargas@example.com",
    interest: "Player",
    submitted: "12 Mar 2026",
    status: "New",
  },
  {
    id: "RI-298",
    name: "Mark Hale",
    email: "mark.hale@example.com",
    interest: "Parent",
    submitted: "11 Mar 2026",
    status: "Contacted",
  },
  {
    id: "RI-290",
    name: "Westbury Rangers",
    email: "office@westbury.example",
    interest: "Club",
    submitted: "08 Mar 2026",
    status: "Converted",
  },
  {
    id: "RI-281",
    name: "Pitch Analytics Ltd",
    email: "hello@pitchanalytics.example",
    interest: "Employer",
    submitted: "04 Mar 2026",
    status: "New",
  },
];

export type VideoRow = {
  player: string;
  title: string;
  uploaded: string;
  duration: string;
  status: "Pending" | "Approved" | "Rejected";
};
export const videoModerationSample: VideoRow[] = [
  {
    player: "Jordan Ellis",
    title: "Passing patterns — U21s",
    uploaded: "13 Nov 2026",
    duration: "2:14",
    status: "Pending",
  },
  {
    player: "Alicia Boateng",
    title: "Match highlights vs Northgate",
    uploaded: "11 Nov 2026",
    duration: "4:02",
    status: "Pending",
  },
  {
    player: "Tom Baxter",
    title: "Pre-season fitness reel",
    uploaded: "05 Nov 2026",
    duration: "1:48",
    status: "Approved",
  },
  {
    player: "Dan Oyelaran",
    title: "Finishing drills",
    uploaded: "02 Nov 2026",
    duration: "3:10",
    status: "Rejected",
  },
];

export const overviewRevenueTrendSample = revenueTrendSample.map((row) => ({
  label: row.month,
  revenue: row.clearingPlus + row.jobPlus,
}));
export const overviewMixSample = revenueMixSample;

/* ---- Typed fallbacks for the moderation queues: same shapes as the real API rows (lib/account/api.ts). ---- */

export const guardianLinksSample: AdminGuardianLink[] = [
  {
    id: 9001,
    status: "accepted",
    player: {
      id: 41,
      name: "Alicia Boateng",
      email: "alicia.boateng@example.com",
    },
    guardian_email: "grace.boateng@example.com",
    guardian_verified: true,
    invited_at: "2026-11-02T09:15:00Z",
    accepted_at: "2026-11-02T18:40:00Z",
    expires_at: "2026-11-09T09:15:00Z",
  },
  {
    id: 9002,
    status: "accepted",
    player: {
      id: 42,
      name: "Mason Whitfield",
      email: "mason.whitfield@example.com",
    },
    guardian_email: "paula.whitfield@example.com",
    guardian_verified: false,
    invited_at: "2026-11-05T11:00:00Z",
    accepted_at: "2026-11-06T08:05:00Z",
    expires_at: "2026-11-12T11:00:00Z",
  },
  {
    id: 9003,
    status: "pending",
    player: { id: 43, name: "Kai Mensah", email: "kai.mensah@example.com" },
    guardian_email: "yaw.mensah@example.com",
    guardian_verified: false,
    invited_at: "2026-11-24T14:30:00Z",
    accepted_at: null,
    expires_at: "2026-12-01T14:30:00Z",
  },
  {
    id: 9004,
    status: "expired",
    player: { id: 44, name: "Rhys Morgan", email: "rhys.morgan@example.com" },
    guardian_email: "carys.morgan@example.com",
    guardian_verified: false,
    invited_at: "2026-10-12T10:00:00Z",
    accepted_at: null,
    expires_at: "2026-10-19T10:00:00Z",
  },
  {
    id: 9005,
    status: "accepted",
    player: {
      id: 45,
      name: "Leo Hargreaves",
      email: "leo.hargreaves@example.com",
    },
    guardian_email: "sam.hargreaves@example.com",
    guardian_verified: true,
    invited_at: "2026-10-28T16:20:00Z",
    accepted_at: "2026-10-29T07:45:00Z",
    expires_at: "2026-11-04T16:20:00Z",
  },
  {
    id: 9006,
    status: "pending",
    player: { id: 46, name: "Amara Okoye", email: "amara.okoye@example.com" },
    guardian_email: "ngozi.okoye@example.com",
    guardian_verified: false,
    invited_at: "2026-11-27T09:00:00Z",
    accepted_at: null,
    expires_at: "2026-12-04T09:00:00Z",
  },
  {
    id: 9007,
    status: "accepted",
    player: { id: 47, name: "Ben Calloway", email: "ben.calloway@example.com" },
    guardian_email: "ruth.calloway@example.com",
    guardian_verified: true,
    invited_at: "2026-09-30T12:10:00Z",
    accepted_at: "2026-10-01T09:00:00Z",
    expires_at: "2026-10-07T12:10:00Z",
  },
];

export const employersSample: AdminEmployer[] = [
  {
    id: 7001,
    name: "Horizon Sports Media Ltd",
    company_number: "12894031",
    country: "GB",
    status: "pending",
    reject_reason: null,
    people: [
      {
        name: "Naomi Fraser",
        email: "naomi@horizonsports.example",
        is_owner: true,
      },
    ],
    created_at: "2026-11-26T10:00:00Z",
  },
  {
    id: 7002,
    name: "Pitchside Group",
    company_number: "09457712",
    country: "GB",
    status: "verified",
    reject_reason: null,
    people: [
      {
        name: "Callum Reid",
        email: "callum@pitchside.example",
        is_owner: true,
      },
      { name: "Iris Gomez", email: "iris@pitchside.example", is_owner: false },
    ],
    created_at: "2026-10-14T09:30:00Z",
  },
  {
    id: 7003,
    name: "Northgate Physio Clinic",
    company_number: "SC601244",
    country: "GB",
    status: "pending",
    reject_reason: null,
    people: [
      {
        name: "Dr Hannah Cole",
        email: "hannah@northgatephysio.example",
        is_owner: true,
      },
    ],
    created_at: "2026-11-22T15:45:00Z",
  },
  {
    id: 7004,
    name: "Southpoint Kitwear",
    company_number: "11230987",
    country: "GB",
    status: "rejected",
    reject_reason: "Company number does not match Companies House records.",
    people: [
      {
        name: "Joe Barton",
        email: "joe@southpointkit.example",
        is_owner: true,
      },
    ],
    created_at: "2026-10-02T13:05:00Z",
  },
  {
    id: 7005,
    name: "Kingsmere Community Trust",
    company_number: "NI662301",
    country: "GB",
    status: "verified",
    reject_reason: null,
    people: [
      {
        name: "Fiona Doyle",
        email: "fiona@kingsmeretrust.example",
        is_owner: true,
      },
    ],
    created_at: "2026-09-18T08:20:00Z",
  },
  {
    id: 7006,
    name: "Ashford Analytics",
    company_number: "13320554",
    country: "GB",
    status: "suspended",
    reject_reason: "Repeated off-platform contact requests.",
    people: [
      {
        name: "Tariq Hussain",
        email: "tariq@ashfordanalytics.example",
        is_owner: true,
      },
    ],
    created_at: "2026-08-07T11:10:00Z",
  },
];

export const dataRequestsSample: AdminDataRequest[] = [
  {
    id: 6001,
    type: "export",
    status: "pending",
    person: {
      id: 41,
      name: "Alicia Boateng",
      email: "alicia.boateng@example.com",
    },
    due_at: "2026-12-18T00:00:00Z",
    grace_until: null,
  },
  {
    id: 6002,
    type: "deletion",
    status: "pending",
    person: { id: 52, name: "Tom Baxter", email: "tom.baxter@example.com" },
    due_at: "2026-12-05T00:00:00Z",
    grace_until: "2026-12-05T00:00:00Z",
  },
  {
    id: 6003,
    type: "export",
    status: "pending",
    person: { id: 53, name: "Priya Shah", email: "priya.shah@example.com" },
    due_at: "2026-12-22T00:00:00Z",
    grace_until: null,
  },
  {
    id: 6004,
    type: "export",
    status: "pending",
    person: { id: 54, name: "Dan Oyelaran", email: "dan.oyelaran@example.com" },
    due_at: "2026-12-09T00:00:00Z",
    grace_until: null,
  },
  {
    id: 6005,
    type: "deletion",
    status: "pending",
    person: { id: 55, name: "Sam Whitlock", email: "sam.whitlock@example.com" },
    due_at: "2026-12-08T00:00:00Z",
    grace_until: "2026-12-08T00:00:00Z",
  },
];

export const safeguardingSample: AdminSafeguarding[] = [
  {
    id: 5001,
    status: "open",
    summary:
      "A club coach messaged a 16-year-old player outside the platform asking for a personal phone number.",
    reporter: {
      id: 61,
      name: "Grace Boateng",
      email: "grace.boateng@example.com",
    },
    subject: { id: 62, name: "Connor Hale", email: "connor.hale@example.com" },
    resolution: null,
    created_at: "2026-11-29T08:30:00Z",
  },
  {
    id: 5002,
    status: "in_review",
    summary:
      "Profile photo of a minor appears to have been shared publicly by a third-party account.",
    reporter: {
      id: 63,
      name: "Paula Whitfield",
      email: "paula.whitfield@example.com",
    },
    subject: null,
    resolution: null,
    created_at: "2026-11-26T17:10:00Z",
  },
  {
    id: 5003,
    status: "closed",
    summary:
      "Guardian reports a trial invitation arrived without their consent being recorded.",
    reporter: {
      id: 64,
      name: "Ruth Calloway",
      email: "ruth.calloway@example.com",
    },
    subject: {
      id: 65,
      name: "Kingsmere United",
      email: "office@kingsmere.example",
    },
    resolution:
      "Consent record re-requested; club reminded of the guardian consent rule. Trial paused until confirmed.",
    created_at: "2026-11-12T09:45:00Z",
  },
  {
    id: 5004,
    status: "open",
    summary: "Abusive language in a direct message thread between two players.",
    reporter: {
      id: 66,
      name: "Leo Hargreaves",
      email: "leo.hargreaves@example.com",
    },
    subject: {
      id: 67,
      name: "Connor Wells",
      email: "connor.wells@example.com",
    },
    resolution: null,
    created_at: "2026-11-28T20:05:00Z",
  },
  {
    id: 5005,
    status: "closed",
    summary: "Suspected fake club account requesting player contact details.",
    reporter: {
      id: 68,
      name: "Fiona Doyle",
      email: "fiona@kingsmeretrust.example",
    },
    subject: null,
    resolution: "Account suspended and reported to the platform trust team.",
    created_at: "2026-10-30T13:25:00Z",
  },
];

export const assignmentsSample: PpmAssignmentRow[] = [
  {
    id: 4001,
    ppm: {
      id: 3,
      name: "Sarah Okafor",
      email: "sarah.okafor@clearingplus.example",
    },
    subject_type: "player",
    subject_id: 41,
    created_at: "2026-11-03T09:00:00Z",
  },
  {
    id: 4002,
    ppm: {
      id: 3,
      name: "Sarah Okafor",
      email: "sarah.okafor@clearingplus.example",
    },
    subject_type: "club",
    subject_id: 12,
    created_at: "2026-11-03T09:05:00Z",
  },
  {
    id: 4003,
    ppm: { id: 4, name: "Dele Osei", email: "dele.osei@clearingplus.example" },
    subject_type: "player",
    subject_id: 44,
    created_at: "2026-11-10T14:20:00Z",
  },
  {
    id: 4004,
    ppm: { id: 4, name: "Dele Osei", email: "dele.osei@clearingplus.example" },
    subject_type: "player",
    subject_id: 46,
    created_at: "2026-11-18T10:45:00Z",
  },
  {
    id: 4005,
    ppm: {
      id: 5,
      name: "Maya Lindqvist",
      email: "maya.lindqvist@clearingplus.example",
    },
    subject_type: "club",
    subject_id: 27,
    created_at: "2026-11-21T16:00:00Z",
  },
];

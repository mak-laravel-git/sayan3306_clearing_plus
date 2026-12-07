/** Sample data for PPM screens that do not have a backend yet (marked with PreviewBadge on the page). */

export type PreviewThread = {
  id: string;
  name: string;
  role: "Player" | "Club" | "Guardian";
  lastMessage: string;
  time: string;
  unread: boolean;
};

export const previewThreads: PreviewThread[] = [
  {
    id: "thr-1",
    name: "Jordan Ellis",
    role: "Player",
    lastMessage: "Thanks, I'll send the club release letter today.",
    time: "09:42",
    unread: true,
  },
  {
    id: "thr-2",
    name: "Ashford Rovers FC",
    role: "Club",
    lastMessage: "Can we move the trial to Thursday?",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "thr-3",
    name: "Noah Fischer",
    role: "Player",
    lastMessage: "Signed and returned the contract.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "thr-4",
    name: "Dana Fischer (Guardian)",
    role: "Guardian",
    lastMessage: "Confirming consent for the trial.",
    time: "Mon",
    unread: false,
  },
  {
    id: "thr-5",
    name: "Harbour Town FC",
    role: "Club",
    lastMessage: "Loved what we saw from Kai Mensah.",
    time: "Mon",
    unread: false,
  },
];

export type PreviewTrial = {
  id: string;
  player: string;
  club: string;
  date: string;
  status: "Scheduled" | "Completed" | "Placed" | "Cancelled";
};

export const previewTrials: PreviewTrial[] = [
  {
    id: "TRL-301",
    player: "Jordan Ellis",
    club: "Ashford Rovers FC",
    date: "12 Mar 2026",
    status: "Scheduled",
  },
  {
    id: "TRL-298",
    player: "Kai Mensah",
    club: "Harbour Town FC",
    date: "08 Mar 2026",
    status: "Completed",
  },
  {
    id: "TRL-294",
    player: "Noah Fischer",
    club: "SV Rheinau",
    date: "02 Mar 2026",
    status: "Placed",
  },
  {
    id: "TRL-289",
    player: "Rhys Morgan",
    club: "Bramley City",
    date: "26 Feb 2026",
    status: "Cancelled",
  },
];

export type PreviewReportRow = {
  metric: string;
  value: string;
  change: string;
};

export const previewReportRows: PreviewReportRow[] = [
  { metric: "Claims submitted", value: "128", change: "+12% MoM" },
  { metric: "Claims approved", value: "74", change: "+6% MoM" },
  { metric: "Trials completed", value: "41", change: "+3% MoM" },
  { metric: "Placements confirmed", value: "19", change: "+9% MoM" },
];

export type PpmClaim = {
  id: string;
  player: string;
  club: string;
  stage: string;
  assignee: string;
  opened: string;
  status: "Submitted" | "PPM Review" | "Discussion" | "Declined";
};
export const ppmClaimsSample: PpmClaim[] = [
  {
    id: "CLM-2051",
    player: "Jordan Ellis",
    club: "Ashford Rovers FC",
    stage: "Trial invitation",
    assignee: "Sarah Okafor",
    opened: "10 Mar 2026",
    status: "PPM Review",
  },
  {
    id: "CLM-2045",
    player: "Noah Fischer",
    club: "Harbour Town FC",
    stage: "Contract offer",
    assignee: "Unassigned",
    opened: "11 Mar 2026",
    status: "Submitted",
  },
  {
    id: "CLM-2042",
    player: "Rhys Morgan",
    club: "Bramley City",
    stage: "Trial invitation",
    assignee: "Unassigned",
    opened: "12 Mar 2026",
    status: "Submitted",
  },
  {
    id: "CLM-2038",
    player: "Kai Mensah",
    club: "Kingsmere United",
    stage: "Player contact",
    assignee: "Sarah Okafor",
    opened: "06 Mar 2026",
    status: "Discussion",
  },
  {
    id: "CLM-2031",
    player: "Amara Okoye",
    club: "Northgate Athletic",
    stage: "Credibility check",
    assignee: "Sarah Okafor",
    opened: "03 Mar 2026",
    status: "PPM Review",
  },
  {
    id: "CLM-2027",
    player: "Leo Hargreaves",
    club: "Southpoint FC",
    stage: "Credibility check",
    assignee: "Unassigned",
    opened: "01 Mar 2026",
    status: "Declined",
  },
  {
    id: "CLM-2019",
    player: "Ben Calloway",
    club: "Ashford Rovers FC",
    stage: "Trial invitation",
    assignee: "Sarah Okafor",
    opened: "24 Feb 2026",
    status: "Discussion",
  },
];

export type PpmThread = {
  id: string;
  contact: string;
  role: "Player" | "Club" | "Guardian";
  subject: string;
  last: string;
  owner: string;
  status: "Awaiting reply" | "Replied" | "Follow up";
};
export const ppmCrmSample: PpmThread[] = [
  {
    id: "T-1",
    contact: "Jordan Ellis",
    role: "Player",
    subject: "Trial day arrangements",
    last: "Today 09:42",
    owner: "Sarah Okafor",
    status: "Replied",
  },
  {
    id: "T-2",
    contact: "Ashford Rovers FC",
    role: "Club",
    subject: "Move trial to Thursday",
    last: "Yesterday",
    owner: "Sarah Okafor",
    status: "Awaiting reply",
  },
  {
    id: "T-3",
    contact: "Dana Fischer",
    role: "Guardian",
    subject: "Consent for trial",
    last: "Mon",
    owner: "Sarah Okafor",
    status: "Follow up",
  },
  {
    id: "T-4",
    contact: "Harbour Town FC",
    role: "Club",
    subject: "Feedback on Kai Mensah",
    last: "Mon",
    owner: "Dele Osei",
    status: "Replied",
  },
  {
    id: "T-5",
    contact: "Noah Fischer",
    role: "Player",
    subject: "Contract return",
    last: "Fri",
    owner: "Dele Osei",
    status: "Replied",
  },
  {
    id: "T-6",
    contact: "Bramley City",
    role: "Club",
    subject: "Trial logistics",
    last: "Fri",
    owner: "Sarah Okafor",
    status: "Awaiting reply",
  },
  {
    id: "T-7",
    contact: "Carys Morgan",
    role: "Guardian",
    subject: "Travel arrangements",
    last: "Thu",
    owner: "Sarah Okafor",
    status: "Follow up",
  },
];

export type PpmTrialRow = {
  id: string;
  player: string;
  club: string;
  date: string;
  venue: string;
  status: "Scheduled" | "Completed" | "Placed" | "Cancelled";
};
export const ppmTrialsSample: PpmTrialRow[] = [
  {
    id: "TRL-301",
    player: "Jordan Ellis",
    club: "Ashford Rovers FC",
    date: "12 Mar 2026",
    venue: "Ashford Training Ground",
    status: "Scheduled",
  },
  {
    id: "TRL-302",
    player: "Amara Okoye",
    club: "Northgate Athletic",
    date: "14 Mar 2026",
    venue: "Northgate Park",
    status: "Scheduled",
  },
  {
    id: "TRL-298",
    player: "Kai Mensah",
    club: "Harbour Town FC",
    date: "08 Mar 2026",
    venue: "Harbour Road",
    status: "Completed",
  },
  {
    id: "TRL-294",
    player: "Noah Fischer",
    club: "Kingsmere United",
    date: "02 Mar 2026",
    venue: "Kingsmere Arena",
    status: "Placed",
  },
  {
    id: "TRL-289",
    player: "Rhys Morgan",
    club: "Bramley City",
    date: "26 Feb 2026",
    venue: "Bramley Sports Hub",
    status: "Cancelled",
  },
  {
    id: "TRL-285",
    player: "Ben Calloway",
    club: "Southpoint FC",
    date: "21 Feb 2026",
    venue: "Southpoint Lane",
    status: "Completed",
  },
];

export type PpmNotification = {
  id: string;
  title: string;
  detail: string;
  kind: "Claim" | "Safeguarding" | "Job+" | "System";
  time: string;
  status: "Unread" | "Read";
};
export const ppmNotificationsSample: PpmNotification[] = [
  {
    id: "N-1",
    title: "New claim awaiting review",
    detail: "CLM-2051 · Jordan Ellis ← Ashford Rovers FC",
    kind: "Claim",
    time: "2h ago",
    status: "Unread",
  },
  {
    id: "N-2",
    title: "Safeguarding follow-up due",
    detail: "Guardian consent missing for Kai Mensah",
    kind: "Safeguarding",
    time: "5h ago",
    status: "Unread",
  },
  {
    id: "N-3",
    title: "AI CV draft ready",
    detail: "Luca Romano · Performance Analyst",
    kind: "Job+",
    time: "Yesterday",
    status: "Unread",
  },
  {
    id: "N-4",
    title: "Trial confirmed",
    detail: "TRL-301 on 12 Mar at Ashford Training Ground",
    kind: "Claim",
    time: "Yesterday",
    status: "Read",
  },
  {
    id: "N-5",
    title: "Employer introduction request",
    detail: "Pitchside Group · Commercial Executive",
    kind: "Job+",
    time: "Mon",
    status: "Read",
  },
  {
    id: "N-6",
    title: "Scheduled maintenance",
    detail: "Dashboard read-only Sunday 02:00–03:00",
    kind: "System",
    time: "Sun",
    status: "Read",
  },
];

export type PpmSafeguardingCase = {
  id: string;
  subject: string;
  summary: string;
  raised: string;
  owner: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In review" | "Closed";
};
export const ppmSafeguardingSample: PpmSafeguardingCase[] = [
  {
    id: "SG-114",
    subject: "Kai Mensah (16)",
    summary: "Guardian consent not recorded before trial invitation",
    raised: "10 Mar 2026",
    owner: "Alastair Reid",
    priority: "High",
    status: "Open",
  },
  {
    id: "SG-112",
    subject: "Amara Okoye (17)",
    summary: "Club asked for personal phone number",
    raised: "08 Mar 2026",
    owner: "Alastair Reid",
    priority: "High",
    status: "In review",
  },
  {
    id: "SG-109",
    subject: "Rhys Morgan (15)",
    summary: "Travel arrangements unclear for away trial",
    raised: "04 Mar 2026",
    owner: "Alastair Reid",
    priority: "Medium",
    status: "In review",
  },
  {
    id: "SG-104",
    subject: "Leo Hargreaves (16)",
    summary: "Photo shared without consent",
    raised: "27 Feb 2026",
    owner: "Alastair Reid",
    priority: "Medium",
    status: "Closed",
  },
  {
    id: "SG-098",
    subject: "Ben Calloway (17)",
    summary: "Reminder: guardian verification pending",
    raised: "20 Feb 2026",
    owner: "Alastair Reid",
    priority: "Low",
    status: "Closed",
  },
];

export type PpmFlaggedMessage = {
  id: string;
  channel: string;
  from: string;
  snippet: string;
  reason: string;
  flaggedAt: string;
  status: "Open" | "Reviewed" | "Escalated";
};

export const ppmFlaggedMessagesSample: PpmFlaggedMessage[] = [
  {
    id: "FLG-41",
    channel: "Club ↔ Player (monitored)",
    from: "Ashford Rovers FC",
    snippet: "Can we get your WhatsApp so we can skip the PPM?",
    reason: "Off-platform contact request",
    flaggedAt: "11 Mar 2026 09:12",
    status: "Open",
  },
  {
    id: "FLG-38",
    channel: "Employer ↔ Candidate",
    from: "Horizon Sports Media",
    snippet: "Send your CV to my personal Gmail instead.",
    reason: "Circumvention language",
    flaggedAt: "10 Mar 2026 16:40",
    status: "Escalated",
  },
  {
    id: "FLG-33",
    channel: "Club ↔ PPM",
    from: "Northgate Athletic",
    snippet: "We already spoke to the player at training.",
    reason: "Direct approach admitted",
    flaggedAt: "08 Mar 2026 11:05",
    status: "Reviewed",
  },
];

export type PlayerDecisionState = "Accepted" | "Hold" | "Declined" | null;

export type PpmJobCandidate = {
  id: string;
  name: string;
  role: string;
  location: string;
  submitted: string;
  eligibility: "Eligible" | "Check needed" | "Not eligible";
};
export const ppmCandidatesSample: PpmJobCandidate[] = [
  {
    id: "C-1",
    name: "Luca Romano",
    role: "Performance Analyst",
    location: "Manchester",
    submitted: "10 Mar 2026",
    eligibility: "Check needed",
  },
  {
    id: "C-2",
    name: "Grace Lindqvist",
    role: "Commercial Executive",
    location: "London",
    submitted: "09 Mar 2026",
    eligibility: "Eligible",
  },
  {
    id: "C-3",
    name: "Michael Udoh",
    role: "Performance Analyst",
    location: "Leeds",
    submitted: "07 Mar 2026",
    eligibility: "Eligible",
  },
  {
    id: "C-4",
    name: "Leah Mensah",
    role: "Operations Coordinator",
    location: "Birmingham",
    submitted: "05 Mar 2026",
    eligibility: "Not eligible",
  },
  {
    id: "C-5",
    name: "Omar Farouk",
    role: "Youth Coach",
    location: "Bristol",
    submitted: "03 Mar 2026",
    eligibility: "Eligible",
  },
  {
    id: "C-6",
    name: "Hannah Cole",
    role: "Physiotherapist",
    location: "Glasgow",
    submitted: "01 Mar 2026",
    eligibility: "Check needed",
  },
];

export type PpmCvDraft = {
  id: string;
  name: string;
  role: string;
  generated: string;
  score: number;
  status: "Ready for review" | "Approved" | "Changes requested";
};
export const ppmCvDraftsSample: PpmCvDraft[] = [
  {
    id: "CV-1",
    name: "Luca Romano",
    role: "Performance Analyst",
    generated: "10 Mar 2026",
    score: 86,
    status: "Ready for review",
  },
  {
    id: "CV-2",
    name: "Grace Lindqvist",
    role: "Commercial Executive",
    generated: "09 Mar 2026",
    score: 91,
    status: "Approved",
  },
  {
    id: "CV-3",
    name: "Leah Mensah",
    role: "Operations Coordinator",
    generated: "06 Mar 2026",
    score: 72,
    status: "Changes requested",
  },
  {
    id: "CV-4",
    name: "Omar Farouk",
    role: "Youth Coach",
    generated: "04 Mar 2026",
    score: 88,
    status: "Ready for review",
  },
  {
    id: "CV-5",
    name: "Michael Udoh",
    role: "Performance Analyst",
    generated: "02 Mar 2026",
    score: 93,
    status: "Approved",
  },
];

export type PpmIntro = {
  id: string;
  candidate: string;
  employer: string;
  role: string;
  requested: string;
  status: "Requested" | "Approved" | "Declined" | "Introduced";
};
export const ppmIntroductionsSample: PpmIntro[] = [
  {
    id: "I-1",
    candidate: "Grace Lindqvist",
    employer: "Pitchside Group",
    role: "Commercial Executive",
    requested: "11 Mar 2026",
    status: "Requested",
  },
  {
    id: "I-2",
    candidate: "Michael Udoh",
    employer: "Horizon Sports Media",
    role: "Performance Analyst",
    requested: "09 Mar 2026",
    status: "Introduced",
  },
  {
    id: "I-3",
    candidate: "Omar Farouk",
    employer: "Ashford Rovers FC",
    role: "Youth Coach",
    requested: "07 Mar 2026",
    status: "Approved",
  },
  {
    id: "I-4",
    candidate: "Leah Mensah",
    employer: "Kingsmere Community Trust",
    role: "Operations Coordinator",
    requested: "03 Mar 2026",
    status: "Declined",
  },
  {
    id: "I-5",
    candidate: "Hannah Cole",
    employer: "Northgate Physio Clinic",
    role: "Physiotherapist",
    requested: "02 Mar 2026",
    status: "Requested",
  },
];

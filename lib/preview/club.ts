/**
 * Sample data for Club dashboard screens that have no backend yet. Every page
 * that reads from here must show a PreviewBadge — none of this is real.
 */

export type PreviewClaim = {
  id: string;
  player: string;
  club: string;
  stage: "Submitted" | "PPM Review" | "Approved" | "Discussion" | "Trial" | "Placement";
  updated: string;
};

export const previewClaims: PreviewClaim[] = [
  { id: "CLM-2051", player: "Jordan Ellis", club: "Ashford Rovers FC", stage: "Discussion", updated: "10 Mar 2026" },
  { id: "CLM-2050", player: "Kai Mensah", club: "Ashford Rovers FC", stage: "Approved", updated: "05 Mar 2026" },
  { id: "CLM-2040", player: "Oskar Lindqvist", club: "Ashford Rovers FC", stage: "Trial", updated: "21 Feb 2026" },
  { id: "CLM-2032", player: "Theo Asante", club: "Ashford Rovers FC", stage: "PPM Review", updated: "15 Feb 2026" },
];

export const claimsByStage: { stage: PreviewClaim["stage"]; count: number }[] = [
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
  { id: "p1", name: "Kai Mensah", age: 18, nation: "England", foot: "Left", positions: "CM / CAM", initials: "KM" },
  { id: "p2", name: "Theo Asante", age: 19, nation: "England", foot: "Right", positions: "CB", initials: "TA" },
  { id: "p3", name: "Noah Fischer", age: 20, nation: "Germany", foot: "Left", positions: "LW / LM", initials: "NF" },
  { id: "p4", name: "Jordan Ellis", age: 17, nation: "England", foot: "Right", positions: "ST", initials: "JE" },
];

export type PreviewShortlistEntry = PreviewPlayer & { addedOn: string; note: string };

export const previewShortlist: PreviewShortlistEntry[] = [
  { ...previewPlayers[0], addedOn: "02 Mar 2026", note: "Trial invite sent" },
  { ...previewPlayers[1], addedOn: "24 Feb 2026", note: "Awaiting PPM review" },
  { ...previewPlayers[2], addedOn: "11 Feb 2026", note: "Watching — next window" },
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
  { id: "s1", name: "Priya Shah", role: "Head of Recruitment", department: "Academy", initials: "PS", status: "Active" },
  { id: "s2", name: "Daniel Cole", role: "Academy Manager", department: "Academy", initials: "DC", status: "Active" },
  { id: "s3", name: "Mia Thornton", role: "Welfare Officer", department: "Safeguarding", initials: "MT", status: "Active" },
  { id: "s4", name: "Ben Osei", role: "Scout — Midlands", department: "Recruitment", initials: "BO", status: "On leave" },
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
  { id: "m1", from: "Sarah Okafor", role: "Senior PPM", preview: "Kai's trial is confirmed for the 19th — can you send over kit sizes?", time: "09:14", unread: true },
  { id: "m2", from: "Sarah Okafor", role: "Senior PPM", preview: "Claim CLM-2050 has been approved, invoice is on its way.", time: "Yesterday", unread: false },
  { id: "m3", from: "Clearing+ Team", role: "Platform", preview: "Your Founding Club credit has been applied to invoice INV-1032.", time: "2 days ago", unread: false },
];

export type PreviewInvoice = {
  id: string;
  description: string;
  amount: string;
  status: "Paid" | "Due" | "Overdue";
  date: string;
};

export const previewInvoices: PreviewInvoice[] = [
  { id: "INV-1032", description: "Claim fee — CLM-2050", amount: "£250.00", status: "Paid", date: "06 Mar 2026" },
  { id: "INV-1021", description: "Club membership — annual licence", amount: "£450.00", status: "Paid", date: "02 Feb 2026" },
  { id: "INV-1040", description: "Claim fee — CLM-2051", amount: "£250.00", status: "Due", date: "14 Mar 2026" },
];

export type PreviewVerificationItem = {
  label: string;
  status: "Verified" | "In review" | "Action needed";
  detail: string;
};

export const previewVerification: PreviewVerificationItem[] = [
  { label: "Club registration", status: "Verified", detail: "Confirmed with the FA registry" },
  { label: "Official email domain", status: "Verified", detail: "Matches the club's website" },
  { label: "Safeguarding policy", status: "In review", detail: "Submitted 2 Mar 2026, awaiting review" },
  { label: "Facilities check", status: "Action needed", detail: "Upload latest ground safety certificate" },
];

export type PreviewSettingEntry = {
  label: string;
  description: string;
  enabled: boolean;
};

export const previewSettings: PreviewSettingEntry[] = [
  { label: "Email notifications", description: "Claim updates, trial confirmations and invoices", enabled: true },
  { label: "SMS alerts for new Claims", description: "Text the primary contact when a Claim is submitted", enabled: false },
  { label: "Public shortlist visibility", description: "Let your PPM see shortlist notes from other clubs", enabled: false },
  { label: "Weekly digest", description: "A Monday summary of Claims, trials and messages", enabled: true },
];

export type PreviewMembershipRow = {
  item: string;
  status: string;
  updated: string;
};

export const previewMembershipRows: PreviewMembershipRow[] = [
  { item: "Founding Welfare licence", status: "Active", updated: "Renews Oct 2026" },
  { item: "Claim credit (first approved Claim)", status: "Granted", updated: "Applied 05 Mar 2026" },
  { item: "League affiliation fee", status: "Current", updated: "Paid Feb 2026" },
];

/**
 * Sample data for admin screens that have no backend yet (see app/(admin)/admin/**).
 * Every screen using this file renders a `PreviewBadge` so it reads as illustrative, not live.
 */

export type ClaimRow = { id: string; player: string; club: string; stage: string; opened: string; status: "Open" | "Review" | "Closed" }
export const claimsSample: ClaimRow[] = [
  { id: "CLM-2051", player: "Jordan Michaels", club: "Ashford Rovers FC", stage: "Trial invitation", opened: "02 Nov 2026", status: "Open" },
  { id: "CLM-2049", player: "Alicia Boateng", club: "Kingsmere United", stage: "PPM review", opened: "28 Oct 2026", status: "Review" },
  { id: "CLM-2044", player: "Tom Baxter", club: "Northgate Athletic", stage: "Discussion", opened: "21 Oct 2026", status: "Open" },
  { id: "CLM-2040", player: "Priya Shah", club: "Kingsmere United", stage: "Placement", opened: "18 Oct 2026", status: "Closed" },
  { id: "CLM-2033", player: "Dan Oyelaran", club: "Southpoint FC", stage: "Approved", opened: "09 Oct 2026", status: "Open" },
]

export type CountryRow = { country: string; players: number; clubs: number; claims: number; growth: string }
export const countryReportsSample: CountryRow[] = [
  { country: "England", players: 1142, clubs: 64, claims: 28, growth: "+8.4%" },
  { country: "Scotland", players: 318, clubs: 19, claims: 7, growth: "+4.1%" },
  { country: "Wales", players: 201, clubs: 11, claims: 4, growth: "+2.9%" },
  { country: "Republic of Ireland", players: 276, clubs: 14, claims: 6, growth: "+6.7%" },
  { country: "Nigeria", players: 409, clubs: 24, claims: 18, growth: "+14.2%" },
]

export type FoundingClubRow = { club: string; tier: string; deadline: string; benefit: string; status: "Confirmed" | "Pending" }
export const foundingClubsSample: FoundingClubRow[] = [
  { club: "Ashford Rovers FC", tier: "Founding — Gold", deadline: "31 Dec 2026", benefit: "0% commission, 24 months", status: "Confirmed" },
  { club: "Kingsmere United", tier: "Founding — Silver", deadline: "31 Dec 2026", benefit: "50% commission, 12 months", status: "Confirmed" },
  { club: "Northgate Athletic", tier: "Founding — Silver", deadline: "31 Jan 2027", benefit: "50% commission, 12 months", status: "Pending" },
  { club: "Southpoint FC", tier: "Founding — Bronze", deadline: "31 Jan 2027", benefit: "25% commission, 6 months", status: "Pending" },
]

export type GrassrootsRow = { period: string; revenue: string; reinvested: string; recipient: string }
export const grassrootsSample: GrassrootsRow[] = [
  { period: "Q4 2026", revenue: "£62,400", reinvested: "£3,120", recipient: "Ashford Youth Academy" },
  { period: "Q3 2026", revenue: "£58,900", reinvested: "£2,945", recipient: "Kingsmere Community FC" },
  { period: "Q2 2026", revenue: "£51,200", reinvested: "£2,560", recipient: "Northgate Grassroots Trust" },
  { period: "Q1 2026", revenue: "£44,800", reinvested: "£2,240", recipient: "Southpoint Junior League" },
]

export type HireRow = { candidate: string; employer: string; role: string; placed: string; fee: string }
export const hiresSample: HireRow[] = [
  { candidate: "Michael Udoh", employer: "Horizon Sports Media", role: "Performance Analyst", placed: "14 Nov 2026", fee: "£1,200" },
  { candidate: "Grace Lindqvist", employer: "Pitchside Group", role: "Commercial Executive", placed: "02 Nov 2026", fee: "£950" },
  { candidate: "Omar Farouk", employer: "Ashford Rovers FC", role: "Youth Coach", placed: "24 Oct 2026", fee: "£800" },
  { candidate: "Leah Mensah", employer: "Clearing+ Partners", role: "Operations Coordinator", placed: "11 Oct 2026", fee: "£700" },
]

export type InvoiceRow = { id: string; billedTo: string; issued: string; amount: string; status: "Paid" | "Due" | "Overdue" }
export const invoicesSample: InvoiceRow[] = [
  { id: "INV-10298", billedTo: "Ashford Rovers FC", issued: "01 Nov 2026", amount: "£1,450.00", status: "Paid" },
  { id: "INV-10301", billedTo: "Kingsmere United", issued: "05 Nov 2026", amount: "£980.00", status: "Due" },
  { id: "INV-10287", billedTo: "Northgate Athletic", issued: "18 Oct 2026", amount: "£620.00", status: "Overdue" },
  { id: "INV-10276", billedTo: "Horizon Sports Media", issued: "09 Oct 2026", amount: "£1,200.00", status: "Paid" },
]

export type CvRow = { candidate: string; role: string; submitted: string; reviewer: string; status: "Approved" | "Pending" | "Changes requested" }
export const jobPlusCvSample: CvRow[] = [
  { candidate: "Michael Udoh", role: "Performance Analyst", submitted: "12 Nov 2026", reviewer: "Sarah Okafor", status: "Approved" },
  { candidate: "Grace Lindqvist", role: "Commercial Executive", submitted: "10 Nov 2026", reviewer: "Sarah Okafor", status: "Pending" },
  { candidate: "Leah Mensah", role: "Operations Coordinator", submitted: "08 Nov 2026", reviewer: "Dele Osei", status: "Changes requested" },
]

export type PaymentRow = { id: string; payer: string; method: string; date: string; amount: string; status: "Settled" | "Pending" | "Failed" }
export const paymentsSample: PaymentRow[] = [
  { id: "PAY-5521", payer: "Ashford Rovers FC", method: "Card", date: "05 Nov 2026", amount: "£1,450.00", status: "Settled" },
  { id: "PAY-5519", payer: "Jordan Michaels", method: "Direct debit", date: "04 Nov 2026", amount: "£24.00", status: "Settled" },
  { id: "PAY-5515", payer: "Kingsmere United", method: "Bank transfer", date: "01 Nov 2026", amount: "£980.00", status: "Pending" },
  { id: "PAY-5502", payer: "Southpoint FC", method: "Card", date: "27 Oct 2026", amount: "£620.00", status: "Failed" },
]

export type PlacementRow = { player: string; club: string; position: string; date: string; fee: string }
export const placementsSample: PlacementRow[] = [
  { player: "Priya Shah", club: "Kingsmere United", position: "Right back", date: "18 Oct 2026", fee: "£1,800" },
  { player: "Dan Oyelaran", club: "Southpoint FC", position: "Striker", date: "02 Oct 2026", fee: "£2,200" },
  { player: "Tariq Bello", club: "Ashford Rovers FC", position: "Midfielder", date: "21 Sep 2026", fee: "£1,500" },
]

export type RegistrationRow = { player: string; guardian: string; stage: string; submitted: string; status: "Verified" | "Pending" | "Flagged" }
export const registrationsSample: RegistrationRow[] = [
  { player: "Jordan Michaels", guardian: "n/a (18+)", stage: "Identity check", submitted: "11 Nov 2026", status: "Pending" },
  { player: "Alicia Boateng", guardian: "Grace Boateng", stage: "Guardian consent", submitted: "09 Nov 2026", status: "Pending" },
  { player: "Tom Baxter", guardian: "n/a (18+)", stage: "Complete", submitted: "28 Oct 2026", status: "Verified" },
  { player: "Sam Whitlock", guardian: "n/a (18+)", stage: "Document review", submitted: "22 Oct 2026", status: "Flagged" },
]

export type RevenueRow = { month: string; clearingPlus: number; jobPlus: number }
export const revenueTrendSample: RevenueRow[] = [
  { month: "Jun", clearingPlus: 14200, jobPlus: 3800 },
  { month: "Jul", clearingPlus: 15800, jobPlus: 4100 },
  { month: "Aug", clearingPlus: 16950, jobPlus: 4600 },
  { month: "Sep", clearingPlus: 18100, jobPlus: 5200 },
  { month: "Oct", clearingPlus: 19450, jobPlus: 5700 },
  { month: "Nov", clearingPlus: 21200, jobPlus: 6300 },
]
export const revenueMixSample = [
  { label: "Membership fees", value: 48 },
  { label: "Job+ commissions", value: 27 },
  { label: "Club subscriptions", value: 16 },
  { label: "Placement fees", value: 9 },
]

export type VideoRow = { player: string; title: string; uploaded: string; duration: string; status: "Pending" | "Approved" | "Rejected" }
export const videoModerationSample: VideoRow[] = [
  { player: "Jordan Michaels", title: "Passing patterns — U21s", uploaded: "13 Nov 2026", duration: "2:14", status: "Pending" },
  { player: "Alicia Boateng", title: "Match highlights vs Northgate", uploaded: "11 Nov 2026", duration: "4:02", status: "Pending" },
  { player: "Tom Baxter", title: "Pre-season fitness reel", uploaded: "05 Nov 2026", duration: "1:48", status: "Approved" },
  { player: "Dan Oyelaran", title: "Finishing drills", uploaded: "02 Nov 2026", duration: "3:10", status: "Rejected" },
]

export const overviewRevenueTrendSample = revenueTrendSample.map((row) => ({ label: row.month, revenue: row.clearingPlus + row.jobPlus }))
export const overviewMixSample = revenueMixSample

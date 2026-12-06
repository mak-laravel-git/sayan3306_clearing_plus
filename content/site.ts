/**
 * Clearing+ public marketing profile and navigation.
 * Audience and legal copy live in content/pages/*; pricing in content/pricing.ts.
 */
export type SiteProfile = {
  label: string
  href: string
}

export type NavItem = {
  href: string
  label: string
}

/** Header/footer brand lockup: logo only, logo + site name, or site name only. */
export type LogoDisplayMode = "logo" | "logo_text" | "text"

export type BrandLockup = {
  /** Site name shown beside / instead of the mark. */
  name: string
  /**
   * Short brand line under the site name (optional).
   * Prefer `tagline` over “slogan” — same term used in SEO/identity.
   */
  tagline?: string | null
  /** Circular mark / icon. Leave empty for a typographic wordmark. */
  logoSrc?: string | null
  /** Default is logo + site name. */
  displayMode?: LogoDisplayMode
}

/** Offline fallback only — live values come from System Settings → General. */
export const brand: BrandLockup = {
  name: "Clearing+",
  tagline: "Global Youth Talent, Verified.",
  logoSrc: "/images/brand/clearing-plus-icon.png",
  displayMode: "logo_text",
}

export const site = {
  name: brand.name,
  role: "Football recruitment clearing for released academy players" as string | undefined,
  tagline: brand.tagline ?? "Global Youth Talent, Verified.",
  summary:
    "The global football recruitment platform connecting released academy players with verified clubs worldwide — with professional placement support at every step." as
    | string
    | undefined,
  location: "United Kingdom" as string | undefined,
  availability: "Find your pre-registered club or register interest.",
  about: [
    "Clearing+ exists for the moment football says “not this time.” We connect players with verified club opportunities worldwide — without exposing private contact details or documents.",
    "Job+ is our related career pathway for non-football work in the UK. Players opt in from Clearing+; employers operate on Job+.",
  ] as readonly string[],
  skills: [] as readonly string[],
  email: "hello@clearingplus.com" as string | undefined,
  profiles: [] as readonly SiteProfile[],
  resumeHref: undefined as string | undefined,
}

export function siteDescription() {
  return site.summary ?? site.role ?? site.name
}

export const primaryNav: readonly NavItem[] = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/players", label: "Players" },
  { href: "/parents", label: "Parents" },
  { href: "/clubs", label: "Clubs" },
  { href: "/founding-clubs", label: "Founding Clubs" },
  { href: "/grassroots", label: "Grassroots" },
  { href: "/about", label: "About" },
]

export const footerPlatformNav: readonly NavItem[] = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/players", label: "For Players" },
  { href: "/parents", label: "For Parents & Guardians" },
  { href: "/clubs", label: "For Clubs" },
  { href: "job-plus-external", label: "For Employers" },
]

export const footerProgrammesNav: readonly NavItem[] = [
  { href: "/founding-clubs", label: "Founding Clubs" },
  { href: "/grassroots", label: "Give Back to Grassroots" },
  { href: "job-plus-external", label: "Job+ Careers" },
]

export const footerCompanyNav: readonly NavItem[] = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/register-interest", label: "Register Interest" },
  { href: "/login", label: "Log in" },
]

export const legalNav: readonly NavItem[] = [
  { href: "/terms", label: "Terms of Use" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/safeguarding", label: "Safeguarding" },
]

export function jobPlusUrl() {
  return process.env.NEXT_PUBLIC_JOB_PLUS_URL || "https://jobplus.maktechlaravel.cloud"
}

export function hasContact() {
  return Boolean(site.email || site.resumeHref || site.profiles.length > 0)
}

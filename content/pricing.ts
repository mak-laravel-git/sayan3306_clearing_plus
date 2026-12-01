export type PricingTier = {
  id: string
  name: string
  price: string
  period: string
  description: string
  features: readonly string[]
  featured?: boolean
  badge?: string
  ctaLabel: string
  ctaHref: string
}

/** Shared player registration fee tiers — How It Works + Players. */
export const playerPricingTiers: readonly PricingTier[] = [
  {
    id: "founding-academy",
    name: "If Releasing Club IS a Founding Club Member",
    price: "£24.99",
    period: "/ year",
    description: "Lowest Annual Player Registration Admin Fee when the releasing club is a Founding Club Member.",
    features: [
      "Verified football profile",
      "Moderated highlight videos",
      "Dedicated placement support",
      "Job+ career opt-in is FREE to register",
    ],
    featured: true,
    badge: "Lowest fee",
    ctaLabel: "Register Interest",
    ctaHref: "/register",
  },
  {
    id: "uk-other",
    name: "If Releasing Club is NOT a Founding Club Member",
    price: "£49.99",
    period: "/ year",
    description: "Annual Player Registration Admin Fee (valid 12 months) for eligible UK players.",
    features: [
      "Verified football profile",
      "Moderated highlight videos",
      "Dedicated placement support",
      "Job+ career opt-in is FREE to register",
    ],
    ctaLabel: "Register Interest",
    ctaHref: "/register",
  },
  {
    id: "international",
    name: "International players",
    price: "£29.99",
    period: "/ year",
    description: "Annual Player Registration Admin Fee (valid 12 months) for eligible international players (GBP).",
    features: [
      "Verified football profile",
      "Moderated highlight videos",
      "Dedicated placement support",
      "Job+ career opt-in is FREE to register",
    ],
    ctaLabel: "Register Interest",
    ctaHref: "/register",
  },
]

export type ClubFeeRow = {
  contractBand: string
  valueLabel: string
  fee: string
}

/** Illustrative club placement fee table from the Clubs mock. */
export const clubFeeRows: readonly ClubFeeRow[] = [
  { contractBand: "First-year contract under £50k", valueLabel: "10% of first-year base", fee: "From £2,500" },
  { contractBand: "£50k – £100k", valueLabel: "10% of first-year base", fee: "£5,000 – £10,000" },
  { contractBand: "Over £100k", valueLabel: "10% of first-year base", fee: "Custom quote" },
]

export const clubFeeCalculatorDefaults = {
  salaryLabel: "Illustrative first-year base salary",
  salaryExample: 60000,
  rate: 0.1,
  note: "Clubs pay the Player Placement Fee to Clearing+, NOT the player. Final fees are confirmed in writing before a Claim completes.",
}

/** UK league licence fees shown by league name (not tiers). */
export const leagueLicenceFees: readonly { league: string; fee: string }[] = [
  { league: "Premier League", fee: "£4,000" },
  { league: "Championship", fee: "£3,000" },
  { league: "League One", fee: "£2,000" },
  { league: "League Two", fee: "£1,000" },
  { league: "National League", fee: "£500" },
]

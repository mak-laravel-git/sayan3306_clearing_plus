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
    description: "Annual Player Registration Admin Fee when your releasing club is a Founding Club Member.",
    features: [
      "Verified football profile",
      "Moderated highlight videos",
      "Dedicated placement support",
      "Paid on submission; fully refunded if not approved",
      "Job+ is free for players",
    ],
    featured: true,
    badge: "Lowest fee",
    ctaLabel: "Create your profile",
    ctaHref: "/register/player",
  },
  {
    id: "uk-other",
    name: "If Releasing Club is NOT a Founding Club Member",
    price: "£49.99",
    period: "/ year",
    description: "Releasing club is NOT a Founding Club Member. Annual Player Registration Admin Fee, valid 12 months.",
    features: [
      "Verified football profile",
      "Moderated highlight videos",
      "Dedicated placement support",
      "Paid on submission; fully refunded if not approved",
      "Job+ is free for players",
    ],
    ctaLabel: "Create your profile",
    ctaHref: "/register/player",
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
      "Paid on submission; fully refunded if not approved",
      "Job+ is free for players",
    ],
    ctaLabel: "Create your profile",
    ctaHref: "/register/player",
  },
]

export type ClubFeeRow = {
  contractBand: string
  valueLabel: string
  fee: string
}

/** Player Placement Fee: the greater of £3,000 or 10% of the first-year contract value. */
export const clubFeeRows: readonly ClubFeeRow[] = [
  { contractBand: "First-year contract up to £30,000", valueLabel: "10% is under £3,000", fee: "£3,000 minimum" },
  { contractBand: "£50,000", valueLabel: "10% of contract value", fee: "£5,000" },
  { contractBand: "£100,000", valueLabel: "10% of contract value", fee: "£10,000" },
  { contractBand: "Over £100,000", valueLabel: "10% of contract value", fee: "10% of contract value" },
]

export const clubFeeCalculatorDefaults = {
  salaryLabel: "First-year contract value",
  salaryExample: 60000,
  rate: 0.1,
  note: "The greater of £3,000 or 10% of the first-year contract value, paid by the club on signing. Clubs pay the Player Placement Fee to Clearing+, NOT the player. 5% goes to the player’s nominated grassroots club.",
}

/** UK league licence fees shown by league name (not tiers). */
export const leagueLicenceFees: readonly { league: string; fee: string }[] = [
  { league: "Premier League", fee: "£4,000" },
  { league: "Championship", fee: "£3,000" },
  { league: "League One", fee: "£2,000" },
  { league: "League Two", fee: "£1,000" },
  { league: "National League", fee: "£500" },
]

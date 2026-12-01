export const homePage = {
  eyebrow: "Football recruitment for released academy players",
  heading: "Your Next Chapter in Football Starts Here.",
  headingParts: {
    before: "Your Next ",
    emphasize: "Chapter",
    middle: " in ",
    emphasize2: "Football",
    after: " Starts Here.",
  },
  lead: "Connecting released academy players with verified football clubs, professional placement support, and new opportunities beyond the pitch.",
  heroCtas: [
    { href: "/players", label: "I'm a Player", variant: "light" as const },
    { href: "/clubs", label: "I'm a Club", variant: "outline" as const },
    { href: "/how-it-works", label: "How It Works", variant: "ghost" as const },
  ],
  trustBar: [
    {
      title: "Verified clubs only",
      description: "Every club checked",
      icon: "shieldCheck" as const,
    },
    {
      title: "PPM-managed Claims",
      description: "Human review, always",
      icon: "search" as const,
    },
    {
      title: "Guardian consent",
      description: "For players aged 16–17",
      icon: "users" as const,
    },
    {
      title: "Private by default",
      description: "Contact details hidden",
      icon: "lock" as const,
    },
  ],
  sampleProfile: {
    badge: "Sample profile",
    verified: "Verified",
    name: "Jordan Ellis",
    position: "Central Midfielder",
    age: "19",
    club: "England · Kingsmere United Academy",
    height: "181 cm",
    foot: "Right",
    level: "Category 2",
    claim: "CLAIM CLM-2051 · PPM credibility review",
    claimLabel: "Claim CLM-2051",
    claimText: "PPM credibility review",
    ppmLabel: "Your PPM",
    ppmText: "Sarah is on it",
    ppm: "YOUR PPM — Sarah is on it",
    highlights: "Approved highlights",
    highlightsSubtitle: "Season 2024/25 · 3:12",
    highlightPoster: "/marketing/hero-highlight.jpg",
    highlightVideo: "/marketing/hero-highlight.mp4",
    highlightVideoType: "video/mp4",
  },
  stepsEyebrow: "How Clearing+ works",
  stepsHeading: "Four steps from release to your next club.",
  stepsIntro:
    "Being released is part of many football journeys. Clearing+ gives you a structured, safe and professional route back into the game.",
  stepsCta: { href: "/how-it-works", label: "See the full process" },
  steps: [
    {
      step: "01",
      title: "Create your football profile",
      description:
        "Add your academy background, positions, statistics and highlight videos — built to the standard clubs expect.",
      icon: "userRound" as const,
    },
    {
      step: "02",
      title: "Complete verification",
      description:
        "Identity, eligibility and academy history checks. Players aged 16–17 need guardian consent before going live.",
      icon: "fingerprint" as const,
    },
    {
      step: "03",
      title: "Become discoverable",
      description:
        "Verified clubs search by position, age, foot, height and availability. Your contact details are never shown.",
      icon: "search" as const,
    },
    {
      step: "04",
      title: "Claims, trials & placement",
      description:
        "Clubs submit a Claim. Your Player Placement Manager reviews it, then guides discussions, trials and placement.",
      icon: "clipboardList" as const,
    },
  ],
  journey: {
    eyebrow: "The player recruitment journey",
    heading: "Every step managed.",
    subheading: "Nothing left to chance.",
    steps: [
      {
        label: "Claim Submitted",
        detail: "STEP 1",
        eyebrow: "Verified club",
        body: "A verified club submits a Claim for a player, with details of the opportunity — a trial, scholarship or contract offer.",
      },
      {
        label: "PPM Review",
        detail: "STEP 2",
        eyebrow: "Player Placement Manager",
        body: "Your PPM checks the club’s credibility, opportunity details and safeguarding fit before anything reaches you.",
      },
      {
        label: "Approved / Rejected",
        detail: "STEP 3",
        eyebrow: "Credibility decision",
        body: "Claims that pass review are approved and shared with you. Claims that don’t are declined — with a clear reason logged.",
      },
      {
        label: "Player Discussion",
        detail: "STEP 4",
        eyebrow: "PPM-managed messaging",
        body: "Conversations stay inside Clearing+. Clubs never get your private contact details; your PPM mediates every exchange.",
      },
      {
        label: "Trial",
        detail: "STEP 5",
        eyebrow: "Trial coordination",
        body: "Dates, travel guidance and named club contacts are arranged with you — and guardians are kept informed for 16–17s.",
      },
      {
        label: "Placement",
        detail: "STEP 6",
        eyebrow: "Signed & supported",
        body: "When you sign, placement support closes the loop. Fees only apply after a successful placement outcome.",
      },
    ],
  },
  audiences: [
    {
      eyebrow: "For players",
      title: "Released isn’t the end. It’s a reset.",
      image: "/marketing/audience-01-players.jpg",
      number: "01",
      label: "For players",
      badge: "br" as const,
      points: [
        "A professional football profile built around your academy career",
        "Highlight videos moderated and approved before clubs see them",
        "A dedicated Player Placement Manager for every Claim",
        "Annual membership from £24.99 — no hidden costs",
      ],
      primary: { href: "/players", label: "Create your profile" },
      secondary: { href: "/players", label: "Player information" },
    },
    {
      eyebrow: "For parents & guardians",
      title: "Peace of mind at every step.",
      image: "/marketing/audience-02-parents.jpg",
      number: "02",
      label: "For parents & guardians",
      badge: "bl" as const,
      reverse: true,
      points: [
        "Guardian consent required for players aged 16–17",
        "Clubs never contact players directly — every conversation runs through a PPM",
        "Private documents and guardian details are never visible to clubs",
        "A clear, confidential route to raise safeguarding concerns",
      ],
      primary: { href: "/parents", label: "Guardian information" },
    },
    {
      eyebrow: "For football clubs",
      title: "Recruit verified talent with confidence.",
      image: "/marketing/audience-03-clubs.jpg",
      number: "03",
      label: "For football clubs",
      badge: "br" as const,
      points: [
        "Search verified, academy-trained players by position, age, foot and availability",
        "Shortlist players and submit Claims in minutes",
        "£100 Claim Fee only after PPM credibility approval",
        "Placement fee only when a player signs",
      ],
      primary: { href: "/clubs", label: "Club information" },
      secondary: { href: "/register/club", label: "Register a club" },
    },
  ],
  humanMiddle: {
    eyebrow: "Player Placement Manager support",
    heading: "Every Claim has a human in the middle.",
    lead: "Your PPM reviews every Claim, manages communication between you and clubs, and stays with you from first contact to signing.",
    points: [
      {
        title: "Credibility checks",
        description: "Every Claim reviewed before it reaches you.",
        icon: "shield" as const,
      },
      {
        title: "Controlled messaging",
        description: "Clubs cannot message players directly.",
        icon: "lock" as const,
      },
      {
        title: "Trial coordination",
        description: "Dates, travel guidance and contacts handled.",
        icon: "clock3" as const,
      },
      {
        title: "Families included",
        description: "Guardians kept informed for 16–17s.",
        icon: "users" as const,
      },
    ],
    chat: {
      name: "Sarah Okafor",
      role: "Player Placement Manager",
      claim: "Claim CLM-2051 · Ashford Rovers FC",
      messages: [
        {
          from: "ppm" as const,
          text: "Hi Jordan — Ashford Rovers FC have submitted a Claim inviting you to a two-day trial. I’ve completed the credibility checks and it’s approved.",
        },
        { from: "player" as const, text: "That’s brilliant! What happens next?" },
        {
          from: "ppm" as const,
          text: "I’ll talk you through it tomorrow at 10:30, then confirm dates, travel and the named coach with the club.",
        },
      ],
      status: "Claim approved by PPM — status updated",
    },
  },
  safety: {
    eyebrow: "Verification & safeguarding",
    heading: "Safety built in — not bolted on.",
    lead: "Young players deserve a recruitment process that protects them. Every part of Clearing+ is designed around verification, consent and controlled communication.",
    cta: { href: "/about", label: "Our safeguarding approach" },
    items: [
      {
        title: "Identity & eligibility checks",
        description: "Every player is verified before their profile goes live.",
        icon: "fingerprint" as const,
      },
      {
        title: "Verified clubs only",
        description: "Clubs are verified before they can search, shortlist or submit Claims.",
        icon: "building2" as const,
      },
      {
        title: "Guardian consent for 16–17s",
        description: "Profiles stay hidden until a parent or guardian approves.",
        icon: "users" as const,
      },
      {
        title: "Moderated video",
        description: "Every highlight video is reviewed before clubs can view it.",
        icon: "video" as const,
      },
      {
        title: "Private by default",
        description: "Contact details, documents and guardian information are never shown to clubs.",
        icon: "shieldCheck" as const,
      },
      {
        title: "Safeguarding reporting",
        description: "A clear, confidential route to raise concerns with our safeguarding lead.",
        icon: "lifeBuoy" as const,
      },
    ],
  },
  founding: {
    badge: "Founding Clubs Programme",
    title: "Help shape Clearing+ from day one.",
    lead: "A limited number of verified clubs can join as Founding Clubs — with a free membership period and a direct voice in how the platform evolves.",
    primary: { href: "/founding-clubs", label: "Explore the programme" },
    secondary: { href: "/register", label: "Register interest" },
    perks: [
      {
        title: "Free membership period",
        description: "An agreed free period, with the end date set individually for each club.",
      },
      {
        title: "Reduced player fees",
        description: "Players released from Founding/member academies register for £24.99.",
      },
      {
        title: "Early access",
        description: "Priority access to newly verified players in your region.",
      },
      {
        title: "Founding recognition",
        description: "A Founding Club badge on your verified club profile.",
      },
    ],
  },
  impact: {
    eyebrow: "Give back to grassroots",
    heading: "The game that raised us deserves something back.",
    lead: "5% of eligible Clearing+ platform revenue is ring-fenced for grassroots football — and reported transparently, quarter by quarter.",
    href: "/grassroots",
    cta: "How the programme works",
    cards: [
      { title: "Ring-fenced", description: "Set aside from eligible platform revenue" },
      { title: "Reported quarterly", description: "Clear, published allocation reporting" },
      { title: "Community-led", description: "Grassroots causes nominated by members" },
    ],
  },
  jobPlus: {
    badge: "Job+ · Powered by Clearing+",
    headingBefore: "Your skills go ",
    headingEmphasize: "beyond",
    headingAfter: " the pitch.",
    lead: "Eligible Clearing+ players can opt in to Job+ — a career placement platform that turns football experience into a professional, human-reviewed CV and introductions to UK employers.",
    points: [
      "AI-assisted CV drafts, reviewed by a Player Placement Manager",
      "A Football-to-Workplace Skills Profile",
      "Introductions to verified UK employers (Version 1)",
    ],
    cta: { href: "/job-plus", label: "Explore Job+" },
    profile: {
      name: "Marcus Bennett",
      role: "Operations Coordinator — Sample",
      tags: ["Leadership", "Planning", "Resilience"],
      note: "Human-reviewed CV",
    },
  },
  faqEyebrow: "FAQs",
  faqHeading: "Questions, answered.",
  faqLead: "Can't find what you're looking for? Our team is happy to help.",
  faqContactHref: "mailto:hello@clearingplus.maktechlaravel.cloud",
  faq: [
    {
      question: "Who can register as a player?",
      answer:
        "Players released from professional or recognised football academies, aged 16 and over. Players aged 16–17 need verified guardian consent before their profile becomes visible to clubs.",
    },
    {
      question: "How much does membership cost?",
      answer:
        "Player membership starts from £24.99 per year. Club and employer pricing is published on the relevant programme pages.",
    },
    {
      question: "Can clubs contact me directly?",
      answer:
        "No. Clubs submit a Claim. A Player Placement Manager mediates contact and keeps your private details protected.",
    },
    {
      question: "What do clubs pay?",
      answer:
        "A £100 Claim Fee after PPM credibility approval, plus a placement fee only when a player signs.",
    },
    {
      question: "What information can clubs see?",
      answer:
        "Consented football information only — career history, positions, approved media and availability. Contact details and identity documents stay private.",
    },
    {
      question: "What is Job+?",
      answer:
        "Job+ is the related career pathway for non-football work in the UK. Players opt in from Clearing+; employers operate on Job+.",
    },
  ],
  finalCta: {
    title: "Ready for your next chapter?",
    lead: "Join as a player, register your club, or tell us you’re interested — we’ll be in touch as we open in your region.",
    actions: [
      { href: "/register", label: "Register as a Player", variant: "light" as const },
      { href: "/register/club", label: "Register a Club", variant: "outline" as const },
      { href: "/register", label: "Register Interest", variant: "ghost" as const },
    ],
  },
}

export const homePage = {
  eyebrow: "Global football recruitment for released academy players",
  heading: "Your Next Chapter in Football Starts Here.",
  headingParts: {
    before: "Your Next ",
    emphasize: "Chapter",
    middle: " in ",
    emphasize2: "Football",
    after: " Starts Here.",
  },
  lead: "Connecting released academy players with verified football clubs worldwide, professional placement support and new opportunities beyond the pitch.",
  heroCtas: [
    { href: "/players", label: "I'm a Player", variant: "light" as const },
    { href: "/clubs", label: "I'm a Club", variant: "outline" as const },
    { href: "/how-it-works", label: "How It Works", variant: "ghost" as const },
  ],
  trustBar: [
    {
      title: "Verified clubs worldwide",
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
    "Being released is part of many football journeys. Clearing+ gives registered, validated players a structured, safe route to professional clubs worldwide.",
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
        "Verified clubs worldwide search by position, age, foot, height and availability. Your contact details are never shown.",
      icon: "search" as const,
    },
    {
      step: "04",
      title: "Claims, trials & placement",
      description:
        "Clubs submit a Claim. Your Player Placement Manager reviews it, then guides discussions, Trial & Club Negotiations and placement.",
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
        label: "Trial & Club Negotiations",
        detail: "STEP 5",
        eyebrow: "Trials and negotiations",
        body: "PPMs still arrange trials. Dates, travel guidance, named club contacts and club negotiations are coordinated with you — and guardians are kept informed for 16–17s.",
      },
      {
        label: "Placement",
        detail: "STEP 6",
        eyebrow: "Signed & supported",
        body: "When you sign, placement support closes the loop. Clubs pay the Player Placement Fee to Clearing+, not the player.",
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
        "Annual Player Registration Admin Fee (valid 12 months) from £24.99 — no hidden costs",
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
        "Clubs cannot contact players directly. All contact goes through the PPM",
        "Private documents and guardian details are never visible to clubs",
        "A clear, confidential route to raise safeguarding concerns",
      ],
      primary: { href: "/parents", label: "Guardian information" },
    },
    {
      eyebrow: "For football clubs",
      title: "Recruit verified talent worldwide — with confidence.",
      image: "/marketing/audience-03-clubs.jpg",
      number: "03",
      label: "For football clubs",
      badge: "br" as const,
      points: [
        "Search verified, academy-trained players by position, age, foot and availability",
        "Shortlist players and submit Claims in minutes",
        "£100 Claim Fee only after PPM credibility approval",
        "Clubs pay the Player Placement Fee to Clearing+, NOT the player",
      ],
      primary: { href: "/clubs", label: "Club information" },
      secondary: { href: "/founding-clubs", label: "Founding Clubs" },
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
        title: "Trial & Club Negotiations",
        description: "Trials, dates, travel guidance and negotiations handled.",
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
        {
          from: "player" as const,
          text: "That’s brilliant! What happens next?",
        },
        {
          from: "ppm" as const,
          text: "I’ll talk you through it tomorrow by 10:30 on the 1st, then confirm dates, travel and the named coach with the club.",
        },
      ],
      status: "Claim approved by PPM — status updated",
    },
  },
  safety: {
    eyebrow: "Verification & safeguarding",
    heading: "Safety built in — not bolted on.",
    lead: "Young players deserve a recruitment process that protects them. Every part of Clearing+ is designed around verification, consent and controlled communication.",
    cta: { href: "/safeguarding", label: "Our safeguarding approach" },
    items: [
      {
        title: "Identity & eligibility checks",
        description: "Every player is verified before their profile goes live.",
        icon: "fingerprint" as const,
      },
      {
        title: "Verified clubs only",
        description:
          "Clubs are verified before they can search, shortlist or submit Claims.",
        icon: "building2" as const,
      },
      {
        title: "Guardian consent for 16–17s",
        description:
          "Profiles stay hidden until a parent or guardian approves.",
        icon: "users" as const,
      },
      {
        title: "Moderated video",
        description:
          "Every highlight video is reviewed before clubs can view it.",
        icon: "video" as const,
      },
      {
        title: "Private by default",
        description:
          "Contact details, documents and guardian information are never shown to clubs.",
        icon: "shieldCheck" as const,
      },
      {
        title: "Safeguarding reporting",
        description:
          "A clear, confidential route to raise concerns with our safeguarding lead.",
        icon: "lifeBuoy" as const,
      },
    ],
  },
  founding: {
    badge: "Founding Clubs Programme",
    title: "Activate by 28 January 2027 and receive your licence credit.",
    lead: "835 clubs are pre-registered. Activate via your official club email to receive a first-year league licence credit plus a £100 Claim credit (valid for 60 days from activation).",
    primary: { href: "/founding-clubs", label: "Find your club" },
    secondary: { href: "/clubs", label: "Club information" },
    perks: [
      {
        title: "First-year licence credit",
        description:
          "A licence credit covering your first-year league licence fee.",
      },
      {
        title: "£100 Claim credit",
        description: "One Claim credit, valid for 60 days from activation.",
      },
      {
        title: "Product input sessions",
        description: "Regular sessions with our product and placement teams.",
      },
      {
        title: "Dedicated PPM contact",
        description: "A named Player Placement Manager for your club.",
      },
    ],
  },
  impact: {
    eyebrow: "Give back to grassroots",
    heading: "The game that raised us deserves something back.",
    lead: "5% of each paid Player Placement Fee goes to the grassroots club the player nominated when registering — once the Placement Fee has been paid.",
    href: "/grassroots",
    cta: "How the programme works",
    cards: [
      {
        title: "Player Placement Fees",
        description: "Payable by the club, NOT the player",
      },
      {
        title: "Reported quarterly",
        description: "Clear, published allocation reporting",
      },
      {
        title: "Player-nominated clubs",
        description:
          "When registering, a player can nominate their grassroots football club to receive 5% of the Clearing+ Player Placement Fee once paid",
      },
    ],
  },
  jobPlus: {
    badge: "Job+ · Powered by Clearing+",
    headingBefore: "Your skills go ",
    headingEmphasize: "beyond",
    headingAfter: " the pitch.",
    lead: "Eligible Clearing+ players can opt in to Job+ — a career placement platform that turns football experience into a professional, human-reviewed CV and introductions to UK employers. Job+ is FREE for candidates.",
    points: [
      "AI-assisted CV drafts, reviewed by a Job+ Placement Manager (JPM)",
      "A Football-to-Workplace Skills Profile",
      "Introductions to verified UK employers",
    ],
    cta: { href: "/job-plus", label: "Explore Job+" },
    profile: {
      name: "Jordan Ellis",
      role: "Operations Coordinator — Sample",
      tags: ["Leadership", "Planning", "Resilience"],
      note: "Human-reviewed CV · Shared after introduction",
    },
  },
  faqEyebrow: "FAQs",
  faqHeading: "Questions, answered.",
  faqLead: "Can't find what you're looking for? Our team is happy to help.",
  faqContactHref: "mailto:hello@clearingplus.com",
  faq: [
    {
      question: "Who can register as a player?",
      answer:
        "Players released from professional or recognised football academies, aged 16 and over. Players aged 16–17 need verified guardian consent before their profile becomes visible to clubs.",
    },
    {
      question: "How much is the Annual Player Registration Admin Fee?",
      answer:
        "It is £24.99 if your releasing club is a Founding Club Member, £49.99 if it is not, and £29.99 for international players. You pay it when you submit your registration, and it is fully refunded if your registration is not approved. There are no other player fees.",
    },
    {
      question: "Can clubs contact me directly?",
      answer:
        "No. Clubs must go through your Player Placement Manager (PPM). The PPM may open a monitored channel for a specific Claim, with your guardian copied if you are under 18.",
    },
    {
      question: "What do clubs pay?",
      answer:
        "Clubs pay an annual licence by league (from £500 to £4,000 in England; Founding Clubs that activate by 28 January 2027 receive a credit for the first year), a £100 Claim Fee when the PPM approves a Claim (invoiced monthly), and a Player Placement Fee on signing: the greater of £3,000 or 10% of the first-year contract value. Clubs pay, NOT the player.",
    },
    {
      question: "What information can clubs see?",
      answer:
        "Consented football information only — career history, positions, approved media and availability. Contact details and identity documents stay private.",
    },
    {
      question: "What is Job+?",
      answer:
        "Job+ is the related career pathway for non-football work in the UK. Players opt in from Clearing+; employers operate on Job+. Job+ is FREE for candidates.",
    },
  ],
  finalCta: {
    title: "Ready for your next chapter?",
    lead: "Join as a player, find your club in the Founding programme, or tell us you’re interested — opportunities with verified clubs worldwide.",
    actions: [
      {
        href: "/register",
        label: "Register as a Player",
        variant: "light" as const,
      },
      {
        href: "/founding-clubs",
        label: "Find your club",
        variant: "outline" as const,
      },
      {
        href: "/register-interest",
        label: "Register Interest",
        variant: "ghost" as const,
      },
    ],
  },
};

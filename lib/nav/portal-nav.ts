import {
  Activity,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building2,
  ClipboardList,
  Contact,
  CreditCard,
  Database,
  FileCheck2,
  Gauge,
  FileText,
  Handshake,
  Flag,
  History,
  Inbox,
  LayoutDashboard,
  Mail,
  MessageSquare,
  MonitorSmartphone,
  Receipt,
  ScrollText,
  Search,
  Settings,
  Settings2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  Users,
  UsersRound,
  Video,
} from "lucide-react";

import { modules } from "@/lib/modules";
import { GUARDIAN_LOCKED_PATHS, PLAYER_LOCKED_PATHS } from "@/lib/nav/registration-lock";
import type { NavGroup, NavItem } from "@/lib/nav";
import type { PortalKey, User } from "@/types/auth";

type Item = NavItem & {
  enabled?: boolean;
  permission?: string;
  children?: Item[];
};

const account: NavGroup = {
  label: "Account",
  items: [
    { title: "Profile", href: "/account/profile", icon: UserRound },
    { title: "Security", href: "/account/security", icon: Shield },
    { title: "Devices", href: "/account/devices", icon: MonitorSmartphone },
    { title: "Privacy and data", href: "/account/privacy", icon: ShieldCheck },
    { title: "My activity", href: "/account/activity", icon: History },
    { title: "Settings", href: "/account/settings", icon: Settings },
  ],
};

const adminGroups: { label: string; items: Item[] }[] = [
  {
    label: "Overview",
    items: [
      { title: "Overview", href: "/admin", icon: LayoutDashboard },
      {
        title: "Country Reports",
        href: "/admin/country-reports",
        icon: BarChart3,
        permission: "users.view",
      },
      {
        title: "Revenue Reports",
        href: "/admin/revenue",
        icon: Receipt,
        permission: "application.audit.view",
      },
    ],
  },
  {
    label: "People & verification",
    items: [
      {
        title: "Player Registrations",
        href: "/admin/player-registrations",
        icon: Users,
        permission: "registrations.review",
      },
      {
        title: "Users & roles",
        href: "/admin/users",
        icon: Users,
        permission: "users.view",
      },
      {
        title: "Guardian Verification",
        href: "/admin/guardians",
        icon: ShieldCheck,
        permission: "guardians.review",
      },
      {
        title: "Guardian Consent",
        href: "/admin/guardian-links",
        icon: Users,
        permission: "guardians.view",
      },
      {
        title: "Clubs & Memberships",
        href: "/admin/clubs",
        icon: Building2,
        permission: "clubs.view",
        children: [
          { title: "All clubs", href: "/admin/clubs", icon: Building2 },
          {
            title: "Club settings",
            href: "/admin/clubs/settings",
            icon: Settings2,
            permission: "clubs.settings.view",
          },
        ],
      },
      {
        title: "Employer Verification",
        href: "/admin/employers",
        icon: Building2,
        permission: "employers.verify",
      },
      {
        title: "Job+ CV Review",
        href: "/admin/job-plus-cv",
        icon: FileText,
        permission: "employers.verify",
      },
      {
        title: "Safeguarding Reports",
        href: "/admin/safeguarding",
        icon: Shield,
        permission: "safeguarding.manage",
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        title: "Claims Management",
        href: "/admin/claims",
        icon: Handshake,
        permission: "ppm.assignments.manage",
      },
      {
        title: "PPM Assignments",
        href: "/admin/ppm",
        icon: Handshake,
        permission: "ppm.assignments.manage",
      },
      {
        title: "Video Moderation",
        href: "/admin/video-moderation",
        icon: Video,
        permission: "media.manage",
      },
      {
        title: "Football Placements",
        href: "/admin/placements",
        icon: Briefcase,
        permission: "ppm.assignments.manage",
      },
      {
        title: "Job+ Hires",
        href: "/admin/hires",
        icon: ClipboardList,
        permission: "employers.verify",
      },
      {
        title: "Data requests (GDPR)",
        href: "/admin/data-requests",
        icon: Database,
        permission: "data.requests.manage",
      },
      {
        title: "Circumvention",
        href: "/admin/circumvention",
        icon: ShieldAlert,
        permission: "safeguarding.manage",
      },
      {
        title: "Flagged Messages",
        href: "/admin/flagged-messages",
        icon: Flag,
        permission: "safeguarding.manage",
      },
      {
        title: "Register Interest",
        href: "/admin/register-interest",
        icon: Inbox,
        permission: "users.view",
      },
    ],
  },
  {
    label: "Finance",
    items: [
      {
        title: "GBP Payments",
        href: "/admin/payments",
        icon: CreditCard,
        permission: "application.audit.view",
      },
      {
        title: "Invoices",
        href: "/admin/invoices",
        icon: Receipt,
        permission: "application.audit.view",
      },
      {
        title: "Give Back to Grassroots",
        href: "/admin/grassroots",
        icon: BadgeCheck,
        permission: "application.settings.manage",
      },
    ],
  },
  {
    label: "System",
    items: [
      {
        title: "System Settings",
        href: "/admin/application",
        icon: SlidersHorizontal,
        permission: "application.settings.manage",
        children: [
          { title: "General", href: "/admin/application", icon: Settings2 },
          { title: "SMTP", href: "/admin/application/smtp", icon: Mail },
          { title: "Payments", href: "/admin/application/payments", icon: CreditCard },
          {
            title: "Security policy",
            href: "/admin/application/security",
            icon: ShieldCheck,
            permission: "security.policy.manage",
          },
          {
            title: "Database backup",
            href: "/admin/application/backup",
            icon: Database,
            enabled: modules.backups,
            permission: "application.backups.manage",
          },
          {
            title: "Audit Logs",
            href: "/admin/application/audit",
            icon: ScrollText,
            enabled: modules.audit,
            permission: "application.audit.view",
          },
        ],
      },
    ],
  },
];

const simpleGroups: Record<
  Exclude<PortalKey, "admin">,
  { label: string; items: Item[] }[]
> = {
  ppm: [
    {
      label: "Placement",
      items: [
        { title: "PPM Overview", href: "/ppm", icon: LayoutDashboard },
        { title: "My caseload", href: "/ppm/caseload", icon: Users },
        { title: "Claim Review Queue", href: "/ppm/claims", icon: Handshake },
        {
          title: "Assigned Claims",
          href: "/ppm/assigned",
          icon: ClipboardList,
        },
        { title: "Communication CRM", href: "/ppm/crm", icon: MessageSquare },
        { title: "Messages", href: "/ppm/messages", icon: Mail },
        {
          title: "Flagged Messages",
          href: "/ppm/flagged-messages",
          icon: Flag,
        },
        { title: "Notifications", href: "/ppm/notifications", icon: Mail },
        { title: "Trials & Placements", href: "/ppm/trials", icon: Briefcase },
        { title: "Reports", href: "/ppm/reports", icon: BarChart3 },
      ],
    },
    {
      label: "Job+",
      items: [
        {
          title: "Job+ Candidate Review (JPM)",
          href: "/ppm/job-plus/candidates",
          icon: Users,
        },
        {
          title: "AI CV Draft Review (JPM)",
          href: "/ppm/job-plus/cv-drafts",
          icon: FileText,
        },
        {
          title: "Introductions & Hires (JPM)",
          href: "/ppm/job-plus/introductions",
          icon: Handshake,
        },
      ],
    },
    {
      label: "Safeguarding",
      items: [
        {
          title: "Safeguarding Cases (lead only)",
          href: "/ppm/safeguarding",
          icon: ShieldAlert,
          permission: "safeguarding.manage",
        },
      ],
    },
  ],
  player: [
    {
      label: "My Football",
      items: [
        { title: "Overview", href: "/player", icon: LayoutDashboard },
        {
          title: "My Football Profile",
          href: "/player/profile",
          icon: UserRound,
        },
        { title: "Video Uploads", href: "/player/videos", icon: Video },
        { title: "Performance Testing", href: "/player/performance", icon: Gauge },
        {
          title: "Private Documents",
          href: "/player/documents",
          icon: FileCheck2,
        },
        {
          title: "Verification",
          href: "/player/verification",
          icon: BadgeCheck,
        },
      ],
    },
    {
      label: "Recruitment",
      items: [
        { title: "My Claims", href: "/player/claims", icon: Handshake },
        {
          title: "PPM Messages",
          href: "/player/messages",
          icon: MessageSquare,
        },
      ],
    },
    {
      label: "Registration",
      items: [
        {
          title: "Registration & Renewal",
          href: "/player/registration",
          icon: ClipboardList,
        },
        {
          title: "Payment History",
          href: "/player/payments",
          icon: CreditCard,
        },
        { title: "Job+ Careers", href: "/player/job-plus", icon: Briefcase },
        { title: "Guardians", href: "/player/guardians", icon: Users },
      ],
    },
  ],
  guardian: [
    {
      label: "Family",
      items: [
        { title: "Verification & players", href: "/guardian", icon: LayoutDashboard },
        {
          title: "Guardian Consent",
          href: "/guardian/consent",
          icon: ShieldCheck,
        },
        {
          title: "Registration fee",
          href: "/guardian/pay",
          icon: CreditCard,
        },
        {
          title: "Player Progress",
          href: "/guardian/progress",
          icon: Activity,
        },
        {
          title: "Claim Notifications",
          href: "/guardian/claims",
          icon: Handshake,
        },
        {
          title: "PPM Conversations",
          href: "/guardian/messages",
          icon: MessageSquare,
        },
        {
          title: "Player's messages (read-only)",
          href: "/guardian/player-messages",
          icon: MessageSquare,
        },
        {
          title: "Report a Concern",
          href: "/guardian/safeguarding",
          icon: ShieldAlert,
        },
        { title: "Job+ Consent", href: "/guardian/job-plus", icon: Briefcase },
        {
          title: "Job+ CV sign-off",
          href: "/guardian/job-plus-cv",
          icon: FileText,
        },
      ],
    },
  ],
  club: [
    {
      label: "Recruitment",
      items: [
        { title: "Overview", href: "/club", icon: LayoutDashboard },
        { title: "Player Search", href: "/club/search", icon: Search },
        { title: "Shortlisted Players", href: "/club/shortlist", icon: Users },
        { title: "My Claims", href: "/club/claims", icon: Handshake },
        { title: "PPM Messages", href: "/club/messages", icon: MessageSquare },
      ],
    },
    {
      label: "Club",
      items: [
        { title: "Club Profile", href: "/club/profile", icon: Contact },
        {
          title: "Club Verification",
          href: "/club/verification",
          icon: BadgeCheck,
          permission: "club.profile.update",
        },
        { title: "Club Licence", href: "/club/membership", icon: Building2, permission: "club.terms.accept" },
        {
          title: "Payments & Invoices",
          href: "/club/payments",
          icon: CreditCard,
          permission: "club.terms.accept",
        },
        { title: "Team", href: "/club/team", icon: UsersRound, permission: "club.staff.manage" },
        { title: "Settings", href: "/club/settings", icon: Settings, permission: "club.profile.update" },
      ],
    },
  ],
  employer: [
    {
      label: "Workspace",
      items: [{ title: "Dashboard", href: "/employer", icon: LayoutDashboard }],
    },
  ],
};

function keep(items: Item[], permissions: readonly string[]): NavItem[] {
  return items
    .filter((item) => item.enabled !== false)
    .filter(
      (item) =>
        item.permission === undefined || permissions.includes(item.permission),
    )
    .map(({ enabled, permission, children, ...rest }) => {
      void enabled;
      void permission;
      return {
        ...rest,
        ...(children ? { children: keep(children, permissions) } : {}),
      };
    })
    .filter((item) => item.children === undefined || item.children.length > 0);
}

function lockForGuardian(groups: NavGroup[], user: Pick<User, "requirements">): NavGroup[] {
  const guardian = user.requirements?.guardian;
  if (!guardian || guardian.verified) return groups;

  return groups.map((group) => ({
    ...group,
    items: group.items.map((item) =>
      item.href && (GUARDIAN_LOCKED_PATHS as readonly string[]).includes(item.href) ? { ...item, locked: true, lockedReason: "our team has verified you" } : item,
    ),
  }));
}

function lockForRegistration(groups: NavGroup[], user: Pick<User, "requirements">): NavGroup[] {
  const registration = user.requirements?.registration;
  if (!registration || registration.live) return groups;

  return groups.map((group) => ({
    ...group,
    items: group.items.map((item) =>
      item.href && (PLAYER_LOCKED_PATHS as readonly string[]).includes(item.href)
        ? { ...item, locked: true }
        : item,
    ),
  }));
}

export function navFor(
  portal: PortalKey | null,
  user: Pick<User, "permissions" | "requirements">,
): NavGroup[] {
  if (user.requirements?.two_factor_setup_needed) {
    return [
      {
        label: "Account",
        items: [
          {
            title: "Two-factor setup",
            href: "/account/two-factor",
            icon: ShieldCheck,
          },
        ],
      },
    ];
  }

  if (portal === null) return [account];

  const groups = portal === "admin" ? adminGroups : simpleGroups[portal];

  return lockForGuardian(lockForRegistration(
    [
      ...groups
        .map((group) => ({
          label: group.label,
          items: keep(group.items, user.permissions),
        }))
        .filter((group) => group.items.length > 0),
      // The account pages live in the user menu, not the sidebar.
    ],
    user,
  ), user);
}

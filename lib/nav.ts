import type { LucideIcon } from "lucide-react";

/** Lucide component, image/SVG URL, or a raw `<svg>` markup string from config. */
export type NavIcon = LucideIcon | string;

export type NavItem = {
  title: string;
  href?: string;
  icon: NavIcon;
  children?: NavItem[];
  /** Shown with a lock and not clickable; the server still refuses the page and its API calls. */
  locked?: boolean;
  /** Why it is locked, finishing the sentence "Locked until …". Defaults to the registration wording. */
  lockedReason?: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export type MenuIcon = NavIcon;

export type UserSummary = {
  id?: string | number;
  name: string;
  email: string;
  avatar?: string | null;
  role?: string | null;
  timezone?: string | null;
};

export type UserMenuItem = {
  title: string;
  /** One short line under the title. */
  description?: string;
  href?: string;
  icon?: MenuIcon;
  onSelect?: () => void;
  variant?: "default" | "destructive";
};

export type UserMenuGroup = {
  label: string;
  items: UserMenuItem[];
};

export type BreadcrumbItem = {
  title: string;
  href?: string;
};

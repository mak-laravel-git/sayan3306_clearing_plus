import { ArrowRight, Building2, UserRound, type LucideIcon } from "lucide-react";

import { RouteReady } from "@/components/transitions/route-ready";
import { TransitionLink as Link } from "@/components/transitions/transition-link";

type Choice = {
  href: "/register/player" | "/register/club";
  icon: LucideIcon;
  title: string;
  text: string;
};

const choices: readonly Choice[] = [
  {
    href: "/register/player",
    icon: UserRound,
    title: "Join as a Player",
    text: "Build your verified football profile and be seen by clubs.",
  },
  {
    href: "/register/club",
    icon: Building2,
    title: "Register as a Club",
    text: "Find verified players through a Placement Manager.",
  },
];

/** Who is joining. The role is only ever decided by the card picked, never by a field a person sends. */
export default function RegisterChooserPage() {
  return (
    <div className="w-full max-w-3xl">
      <RouteReady />
      <h1 className="text-center font-display text-3xl font-semibold tracking-tight sm:text-4xl">How would you like to join?</h1>
      <ul className="mt-9 grid gap-5 sm:grid-cols-2">
        {choices.map(({ href, icon: Icon, title, text }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex h-full flex-col rounded-3xl border border-white/15 bg-white/[0.07] p-7 text-left backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.12] focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
                <Icon className="size-7" aria-hidden />
              </span>
              <span className="mt-6 block font-display text-2xl font-semibold">{title}</span>
              <span className="mt-2 block flex-1 text-[15px] leading-7 text-white/75">{text}</span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                Continue <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

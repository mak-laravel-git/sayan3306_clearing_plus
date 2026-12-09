import { ArrowRight, ArrowUpRight, Briefcase, Building2, UserRound, type LucideIcon } from "lucide-react";

import { RouteReady } from "@/components/transitions/route-ready";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { jobPlusUrl } from "@/content/site";

type Choice = {
  key: string;
  href: string;
  /** The employer card leaves this site for the Job+ register page. */
  external?: boolean;
  icon: LucideIcon;
  product: string;
  title: string;
  text: string;
  cta: string;
};

function choices(): readonly Choice[] {
  return [
    {
      key: "player",
      href: "/register/player",
      icon: UserRound,
      product: "Clearing+",
      title: "Player",
      text: "Build a verified football profile and be considered by clubs through a Placement Manager.",
      cta: "Join as a player",
    },
    {
      key: "club",
      href: "/register/club",
      icon: Building2,
      product: "Clearing+",
      title: "Club",
      text: "Find verified players for your squad, with every Claim handled by a Placement Manager.",
      cta: "Find and activate your club",
    },
    {
      key: "employer",
      href: `${jobPlusUrl().replace(/\/+$/, "")}/register`,
      external: true,
      icon: Briefcase,
      product: "Job+",
      title: "Employer",
      text: "Hire from a pool of players building careers beyond the pitch. Opens on Job+.",
      cta: "Continue on Job+",
    },
  ];
}

const cardClass =
  "group flex h-full items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-4 text-left backdrop-blur-md transition duration-200 hover:border-white/40 hover:bg-white/[0.12] focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none active:bg-white/[0.16] md:flex-col md:items-stretch md:gap-0 md:rounded-3xl md:p-7 md:hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

/** Who is joining. The role is only ever decided by the card picked, never by a field a person sends. */
export default function RegisterChooserPage() {
  return (
    <div className="w-full max-w-5xl">
      <RouteReady />
      <div className="text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Create an account</p>
        <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-4xl md:mt-3">How would you like to join?</h1>
      </div>

      <ul className="mt-7 grid gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
        {choices().map(({ key, href, external, icon: Icon, product, title, text, cta }) => {
          const body = (
            <>
              <span className="flex shrink-0 items-center justify-between md:w-full">
                <span className="flex size-12 items-center justify-center rounded-xl bg-white text-primary shadow-lg shadow-black/20 md:size-14 md:rounded-2xl">
                  <Icon className="size-6 md:size-7" aria-hidden />
                </span>
                <span className="hidden rounded-full border border-white/25 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/80 md:inline">
                  {product}
                </span>
              </span>
              <span className="min-w-0 flex-1 md:mt-7 md:flex md:flex-col">
                <span className="block text-[11px] font-semibold tracking-wider text-white/60 uppercase md:hidden">{product}</span>
                <span className="block font-display text-xl font-semibold md:text-2xl">{title}</span>
                <span className="mt-1 block text-sm leading-6 text-white/75 md:mt-2 md:flex-1 md:text-[15px] md:leading-7">{text}</span>
              </span>
              <span className="shrink-0 md:mt-7 md:inline-flex md:items-center md:gap-2 md:text-sm md:font-semibold">
                <span className="hidden md:inline">{cta}</span>
                <span className="sr-only md:hidden">{cta}</span>
                {external ? (
                  <ArrowUpRight className="size-5 text-white/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:size-4 md:text-inherit" aria-hidden />
                ) : (
                  <ArrowRight className="size-5 text-white/70 transition group-hover:translate-x-1 md:size-4 md:text-inherit" aria-hidden />
                )}
              </span>
            </>
          );

          return (
            <li key={key}>
              {external ? (
                <a href={href} rel="noopener" className={cardClass}>
                  {body}
                </a>
              ) : (
                <Link href={href as "/register/player"} className={cardClass}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-7 flex flex-col items-center gap-3 text-center md:mt-10 sm:flex-row sm:justify-center sm:gap-5">
        <p className="text-sm text-white/70">Not ready to create an account yet?</p>
        <Link
          href={"/register-interest" as "/register/player"}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 sm:w-auto text-sm font-semibold transition hover:bg-white hover:text-primary focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none"
        >
          Register interest
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

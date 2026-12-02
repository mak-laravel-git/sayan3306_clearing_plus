import { Check } from "lucide-react";

import { PillLink } from "@/components/site/marketing/pill-link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { PricingTier } from "@/content/pricing";
import { cn } from "cn";

const copy: Record<string, { name: string; blurb: string }> = {
  "founding-academy": {
    name: "Founding / member academy",
    blurb: "Players released from a Founding Club or member academy.",
  },
  "uk-other": {
    name: "Other UK players",
    blurb: "Players based in England, Scotland, Wales or Northern Ireland.",
  },
  international: {
    name: "International players",
    blurb: "Players based outside the United Kingdom.",
  },
};

const features = [
  "Verified football profile",
  "Moderated highlight videos",
  "Dedicated PPM support",
  "Job+ career opt-in (eligible players)",
];

/** Three Annual Player Registration Admin Fee cards. Prices come from the shared tier data. */
export function MembershipCards({ tiers }: { tiers: readonly PricingTier[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {tiers.map((tier) => {
        const featured = Boolean(tier.featured);
        const text = copy[tier.id] ?? {
          name: tier.name,
          blurb: tier.description,
        };
        return (
          <Card
            key={tier.id}
            className={cn(
              "relative gap-0 rounded-3xl p-7 ring-0",
              featured
                ? "bg-primary text-white"
                : "border border-[#E2E8F0] bg-white",
            )}
          >
            {tier.badge ? (
              <Badge className="mb-3 w-fit self-start h-auto sm:absolute sm:top-5 sm:right-5 sm:mb-0 rounded-full bg-white px-2.5 py-1 text-[11px]/[16.5px] font-bold text-primary hover:bg-white">
                {tier.badge}
              </Badge>
            ) : null}
            <p
              className={cn(
                "text-sm/5 font-semibold",
                featured ? "text-white/70" : "text-[#62748E]",
              )}
            >
              {text.name}
            </p>
            <p className="mt-4 flex items-baseline gap-1">
              <span
                className={cn(
                  "font-display text-5xl/[48px] font-extrabold tracking-[-0.025em]",
                  featured ? "text-white" : "text-primary",
                )}
              >
                {tier.price}
              </span>
              <span
                className={cn(
                  "text-base/6",
                  featured ? "text-white/50" : "text-[#90A1B9]",
                )}
              >
                /year
              </span>
            </p>
            <p
              className={cn(
                "mt-3 text-sm/5",
                featured ? "text-white/60" : "text-[#45556C]",
              )}
            >
              {text.blurb}
            </p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-sm/5">
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      featured ? "text-white" : "text-primary",
                    )}
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span
                    className={featured ? "text-white/80" : "text-[#314158]"}
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            <PillLink
              href={tier.ctaHref}
              variant={featured ? "light" : "primary"}
              size="pill"
              className={cn(
                "mt-7 h-10 min-h-10 w-full text-sm/5",
                featured ? "text-primary" : "shadow-none",
              )}
            >
              Register
            </PillLink>
          </Card>
        );
      })}
    </div>
  );
}

import type { Route } from "next"
import Image from "next/image"

import { NewsletterJoin } from "@/components/site/marketing/newsletter-join"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import {
  footerCompanyNav,
  footerPlatformNav,
  footerProgrammesNav,
  jobPlusUrl,
  legalNav,
  site,
} from "@/content/site"

function resolveFooterHref(href: string) {
  return href === "job-plus-external" ? jobPlusUrl() : href
}

function FooterNavLink({ href, label }: { href: string; label: string }) {
  const resolved = resolveFooterHref(href)
  const className = "text-sm text-white/80 hover:text-white"
  if (resolved.startsWith("mailto:") || resolved.startsWith("http")) {
    return (
      <a
        href={resolved}
        className={className}
        {...(resolved.startsWith("http") ? { rel: "noopener", target: "_blank" } : {})}
      >
        {label}
      </a>
    )
  }
  return (
    <Link href={resolved as Route} className={className}>
      {label}
    </Link>
  )
}

export function SiteFooter({ brandName = "Clearing+" }: { brandName?: string }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 md:px-6 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Clearing+ home">
            <Image
              src="/brand/clearing-plus-mark.png"
              alt=""
              width={44}
              height={44}
              className="size-10 object-contain sm:size-11"
            />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-[1.0625rem] font-bold tracking-tight text-white sm:text-[1.125rem]">
                Clearing<span className="text-[#A89CFF]">+</span>
              </span>
              <span className="mt-1 truncate text-[0.625rem] font-medium tracking-[0.01em] text-white/55 sm:text-[0.6875rem]">
                {site.tagline}
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{site.summary}</p>
          <NewsletterJoin />
        </div>

        <nav aria-label="Platform">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">Platform</p>
          <ul className="mt-3 space-y-2.5">
            {footerPlatformNav.map((item) => (
              <li key={item.href + item.label}>
                <FooterNavLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Programmes">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">
            Programmes
          </p>
          <ul className="mt-3 space-y-2.5">
            {footerProgrammesNav.map((item) => (
              <li key={item.href + item.label}>
                <FooterNavLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">Company</p>
          <ul className="mt-3 space-y-2.5">
            {footerCompanyNav.map((item) => (
              <li key={item.href + item.label}>
                <FooterNavLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-white/10 px-4 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-6">
        <p>
          © {year} {brandName} — clearingplus.com
        </p>
        <div className="flex gap-4">
          {legalNav.map((item) => (
            <Link key={item.href} href={item.href as Route} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

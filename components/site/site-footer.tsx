import type { Route } from "next"
import { Mail, MapPin } from "lucide-react"
import { BrandLogo, type BrandLogoModel } from "@/components/site/brand-logo"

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
  const className = "text-sm/[21px] text-white/70 hover:text-white"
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

export function SiteFooter({ brand }: { brand: BrandLogoModel }) {
  const year = new Date().getFullYear()
  const brandName = brand.name
  const columns = [
    { title: "Platform", items: footerPlatformNav },
    { title: "Programmes", items: footerProgrammesNav },
    { title: "Company", items: footerCompanyNav },
    { title: "Legal", items: legalNav },
  ]

  return (
    <footer className="border-t border-[#8CA2BC]/50 bg-[#0b1d33] text-white">
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-16 pb-10 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-9 lg:gap-12">
          <div className="lg:col-span-4">
            <BrandLogo brand={brand} tone="onDark" size="lg" />
            <p className="mt-5 max-w-sm text-[15px]/6 text-white/55">{site.summary}</p>
            <ul className="mt-6 space-y-2 text-sm/6 text-white/70">
              {site.email ? (
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 shrink-0 text-mist" aria-hidden />
                  <a href={`mailto:${site.email}`} className="hover:text-white">
                    {site.email}
                  </a>
                </li>
              ) : null}
              {site.location ? (
                <li className="flex items-center gap-2.5">
                  <MapPin className="size-4 shrink-0 text-mist" aria-hidden />
                  {site.location}
                </li>
              ) : null}
            </ul>
            <NewsletterJoin />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-5">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-[11px]/4 font-bold tracking-[0.18em] text-white/40 uppercase">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {col.items.map((item) => (
                    <li key={item.href + item.label}>
                      <FooterNavLink href={item.href} label={item.label} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs/4 text-white/45 md:flex-row md:items-start md:justify-between">
          <p>
            © {year} {brandName} · clearingplus.com
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href as Route} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

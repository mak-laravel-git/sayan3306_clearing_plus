import type { ReactNode } from "react"

import { JsonLd } from "@/components/seo/json-ld"
import { TrafficReporter } from "@/components/seo/traffic-reporter"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { fetchPageSeo } from "@/lib/seo/public"
import { fetchPublicSettings } from "@/lib/settings/public"
import { siteStructuredData } from "@/lib/structured-data"

/** Site-level schema (owner + WebSite) belongs to the public pages only, never to login or admin. */
export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [home, settings] = await Promise.all([fetchPageSeo("/"), fetchPublicSettings()])
  const brand = {
    name: settings.short_name || settings.name,
    tagline: settings.tagline,
    logoUrl: settings.logo_url,
    displayMode: settings.logo_display_mode,
  }

  return (
    <div className="bg-background text-foreground light flex min-h-svh flex-1 flex-col">
      <JsonLd data={siteStructuredData(home.identity, home.description)} />
      {home.identity.tracking_enabled ? <TrafficReporter /> : null}
      <SiteHeader brand={brand} />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter brand={brand} />
    </div>
  )
}

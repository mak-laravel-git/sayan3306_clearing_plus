import type { Metadata, Viewport } from "next";
import {
  Hanken_Grotesk,
  Instrument_Serif,
  Inter,
  Manrope,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AnimationProvider } from "@/components/animations/providers/animation-provider";
import { AppToaster } from "@/components/app-toaster";
import { SectionErrorBoundary } from "@/components/site/section-error-boundary";
import { TransitionProvider } from "@/components/transitions/transition-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { activeBranding } from "@/lib/brand/flag";
import { fetchBrandIcons } from "@/lib/brand/icons";
import { fetchPageSeo } from "@/lib/seo/public";

import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic", "normal"],
});

/** Browser chrome follows the light and dark backgrounds in globals.css. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F6F3" },
    { media: "(prefers-color-scheme: dark)", color: "#0B2646" },
  ],
  colorScheme: "light dark",
};

/** Site-wide parts only; each public page sets its own title, description, canonical and OG. */
export async function generateMetadata(): Promise<Metadata> {
  const [{ identity }, brand] = await Promise.all([fetchPageSeo("/"), fetchBrandIcons()]);
  const v = `?v=${brand.version}`;

  return {
    metadataBase: new URL(identity.site_url),
    title: {
      default: identity.name,
      template: `%s · ${identity.name}`,
    },
    applicationName: identity.name,
    creator: identity.name,
    formatDetection: { telephone: false, address: false, email: false },
    icons: {
      icon: [
        { url: `/favicon.ico${v}`, type: "image/x-icon" },
        { url: `/brand/icon-192.png${v}`, sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: `/brand/apple-touch-icon.png${v}`, sizes: "180x180", type: "image/png" }],
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const home = await fetchPageSeo("/");

  return (
    <html
      lang={home.identity.locale.replace("_", "-") || "en"}
      suppressHydrationWarning
      data-branding={activeBranding()}
      style={{ colorScheme: "light" }}
      className={`${inter.variable} ${manrope.variable} ${jakarta.variable} ${hanken.variable} ${instrumentSerif.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <AnimationProvider>
          <TransitionProvider>
            <TooltipProvider>
              <div className="flex min-h-svh flex-1 flex-col">
                <SectionErrorBoundary>{children}</SectionErrorBoundary>
              </div>
              <AppToaster />
            </TooltipProvider>
          </TransitionProvider>
        </AnimationProvider>
      </body>
    </html>
  );
}

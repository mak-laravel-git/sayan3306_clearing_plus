import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";

import { TransitionLink as Link } from "@/components/transitions/transition-link";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** The join page stands on its own: brand background, the logo, and nothing else around the two choices. */
export default function JoinLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden bg-secondary text-white">
      <Image src="/marketing/hero-stadium-full.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#06101c]/97 via-[#0b2646]/92 to-[#3222c2]/65" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_15%,rgba(50,34,194,0.45),transparent_55%)]" />

      <header className="px-5 pt-5 sm:px-10 sm:pt-8">
        <Link href="/" className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <Image src="/images/brand/clearing-plus-icon.png" alt="" width={64} height={64} className="size-11 object-contain sm:size-14" priority />
          <span className="font-display text-xl font-bold sm:text-2xl tracking-tight">
            Clearing<span className="text-white/90">+</span>
          </span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-6 sm:px-10 sm:py-10">{children}</main>
    </div>
  );
}

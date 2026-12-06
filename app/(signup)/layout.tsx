import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";

import TextLink from "@/components/forms/text-link";
import { TransitionLink as Link } from "@/components/transitions/transition-link";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** Same stadium-and-navy look as the site and the join page; the form sits straight on it, centred, with no box. */
export default function SignupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden bg-secondary text-white">
      <Image src="/marketing/hero-stadium-full.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#06101c]/97 via-[#0b2646]/92 to-[#3222c2]/65" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_15%,rgba(50,34,194,0.45),transparent_55%)]" />

      <header className="flex items-center justify-between px-5 pt-4 sm:px-10 sm:pt-5">
        <Link href="/" className="inline-flex items-center gap-2 transition-opacity hover:opacity-90">
          <Image src="/images/brand/clearing-plus-icon.png" alt="" width={48} height={48} className="size-10 object-contain" priority />
          <span className="font-display text-xl font-bold tracking-tight">
            Clearing<span className="text-white/90">+</span>
          </span>
        </Link>
        <p className="text-sm text-white/70">
          <span className="hidden sm:inline">Already registered? </span>
          <TextLink href="/login" className="font-semibold text-white decoration-white/40">
            Sign in
          </TextLink>
        </p>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-5 sm:px-10">{children}</main>
    </div>
  );
}

import type { Metadata } from "next"
import type { ReactNode } from "react"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { KeyRound, ShieldCheck } from "lucide-react"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

const notes = [
  { title: "Your session stays in this app", icon: ShieldCheck },
  { title: "Password and two-factor live in the workspace", icon: KeyRound },
]

/**
 * Stays static: reading the session here would render every auth page per
 * request. Proxy sends signed-in visitors to their portal instead.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative grid min-h-svh bg-cp-paper lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <aside className="hidden flex-col justify-between bg-cp-navy px-10 py-12 text-white lg:flex">
        <div>
          <Link href="/" className="font-display text-lg font-bold tracking-tight">
            Clearing<span className="text-cp-primary">+</span>
          </Link>
          <p className="mt-8 max-w-sm font-display text-3xl font-semibold tracking-tight">
            Sign in to your workspace.
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">
            Profile, password, and two-factor authentication are managed after you sign in.
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {notes.map(({ title, icon: Icon }) => (
            <li key={title} className="flex items-center gap-3 text-sm text-white/80">
              <span className="flex size-8 items-center justify-center rounded-lg border border-white/15 bg-white/5">
                <Icon className="size-4 text-white" />
              </span>
              {title}
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-6 inline-flex font-display text-lg font-bold tracking-tight lg:hidden">
            Clearing<span className="text-cp-primary">+</span>
          </Link>
          <div className="**:data-[slot=card]:rounded-2xl **:data-[slot=card]:border-cp-navy/10 **:data-[slot=card]:bg-white **:data-[slot=card]:shadow-sm">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

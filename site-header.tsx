import { Heart, Menu, X } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";

import { Logo } from "@/components/logo";
import { useDemo } from "@/lib/demo-context";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  { label: "Browse matches", to: "/matches" },
  { label: "Membership", to: "/membership" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { signedIn } = useDemo();

  return (
    <>
      <div className="bg-wine-deep px-4 py-2 text-center text-xs font-medium tracking-wide text-cream">
        Meaningful introductions. Thoughtful connections. <span className="text-gold-light">Your story begins here.</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => {
              const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return <Link key={item.to} to={item.to} className={cn("relative py-2 text-sm font-semibold transition hover:text-primary", active ? "text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-0.5 after:w-5 after:rounded-full after:bg-gold" : "text-foreground")}>{item.label}</Link>;
            })}
          </nav>
          <div className="hidden items-center gap-3 sm:flex">
            <Link to={signedIn ? "/dashboard" : "/login"} className="inline-flex h-11 items-center rounded-full px-4 text-sm font-bold text-primary transition hover:bg-cream">
              {signedIn ? "My dashboard" : "Log in"}
            </Link>
            <Link to="/register" className="primary-button h-11 px-5"><Heart className="size-4" /> Create account</Link>
          </div>
          <button type="button" className="flex size-11 items-center justify-center rounded-full border border-border text-primary lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-border bg-background px-4 pb-6 pt-3 shadow-soft lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col" aria-label="Mobile navigation">
              {navigation.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="border-b border-border/60 py-3.5 text-sm font-semibold text-foreground">{item.label}</Link>)}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link to={signedIn ? "/dashboard" : "/login"} onClick={() => setOpen(false)} className="outline-button">{signedIn ? "Dashboard" : "Log in"}</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="primary-button">Create account</Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

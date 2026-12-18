import {
  Bell,
  Check,
  ChevronRight,
  CircleUserRound,
  Crown,
  Eye,
  FileText,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Search,
  Settings,
  UserRoundCheck,
  X,
} from "lucide-react";
import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState, type ComponentType } from "react";

import { Logo } from "@/components/logo";
import { currentUserImage } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";
import { cn } from "@/lib/utils";

const menu: { label: string; to: string; icon: ComponentType<{ className?: string }> }[] = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "My Profile", to: "/my-profile", icon: CircleUserRound },
  { label: "Complete Profile", to: "/complete-profile", icon: UserRoundCheck },
  { label: "My Matches", to: "/matches", icon: Heart },
  { label: "Search Profiles", to: "/matches", icon: Search },
  { label: "Shortlisted", to: "/shortlisted", icon: Heart },
  { label: "Viewed Profiles", to: "/viewed", icon: Eye },
  { label: "Messages", to: "/messages", icon: MessageCircle },
  { label: "Subscription", to: "/membership", icon: Crown },
  { label: "Account Settings", to: "/settings", icon: Settings },
];

const pageNames: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/my-profile": "My profile",
  "/complete-profile": "Complete profile",
  "/matches": "Discover matches",
  "/shortlisted": "Shortlisted profiles",
  "/viewed": "Viewed profiles",
  "/messages": "Messages",
  "/settings": "Account settings",
};

export function DashboardShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const { completion, remainingViews, membership, logout, shortlisted } = useDemo();
  const pageName = pageNames[pathname] ?? (pathname.startsWith("/profiles/") ? "Profile details" : "Membership");

  const handleLogout = () => {
    logout();
    void navigate({ to: "/login" });
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-wine-deep text-sidebar-foreground">
      <div className="flex h-20 items-center justify-between border-b border-sidebar-border px-5">
        <Logo inverse />
        <button type="button" className="flex size-9 items-center justify-center rounded-full text-cream lg:hidden" onClick={() => setMobileOpen(false)} aria-label="Close dashboard menu"><X className="size-5" /></button>
      </div>
      <div className="border-b border-sidebar-border px-5 py-5">
        <div className="flex items-center gap-3">
          <img src={currentUserImage.url} alt="Aarav Malhotra" width={1152} height={1440} className="size-12 rounded-full border-2 border-gold object-cover object-top" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">Aarav Malhotra</p>
            <p className="mt-0.5 text-xs text-gold-light">{membership} member</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-[0.7rem] text-cream/70"><span>Profile completion</span><span className="font-bold text-gold-light">{completion}%</span></div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream/15"><div className="h-full rounded-full bg-gold transition-all" style={{ width: `${completion}%` }} /></div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Dashboard navigation">
        {menu.map((item, index) => {
          const active = item.to === "/matches" ? pathname === "/matches" && item.label === "My Matches" : pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={`${item.label}-${index}`}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={cn("flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition", active ? "bg-sidebar-accent text-gold-light" : "text-cream/70 hover:bg-sidebar-accent/70 hover:text-cream")}
            >
              <Icon className="size-[1.1rem] shrink-0" />
              <span>{item.label}</span>
              {item.label === "Shortlisted" && shortlisted.length > 0 && <span className="ml-auto rounded-full bg-gold px-2 py-0.5 text-[0.65rem] font-bold text-wine-deep">{shortlisted.length}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border p-4">
        <div className="mb-3 rounded-xl bg-cream/5 p-3">
          <p className="flex items-center gap-2 text-xs font-semibold text-gold-light"><FileText className="size-3.5" /> Profile checklist</p>
          <div className="mt-3 space-y-2 text-[0.7rem] text-cream/65">
            <p className="flex items-center gap-2"><Check className="size-3 text-gold" /> Basic information</p>
            <p className="flex items-center gap-2"><Check className="size-3 text-gold" /> Education & career</p>
            <Link to="/complete-profile" className="flex items-center gap-2 hover:text-cream"><ChevronRight className="size-3 text-gold" /> Add family details</Link>
          </div>
        </div>
        <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-cream/65 transition hover:bg-sidebar-accent hover:text-cream"><LogOut className="size-4" /> Logout</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream/55 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen lg:block">{sidebar}</aside>
      {mobileOpen && <div className="fixed inset-0 z-50 bg-wine-deep/50 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)}><aside className="h-full w-[19rem] max-w-[88vw]" onClick={(event) => event.stopPropagation()}>{sidebar}</aside></div>}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button type="button" className="flex size-10 items-center justify-center rounded-full border border-border text-primary lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open dashboard menu"><Menu className="size-5" /></button>
            <div><p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">My shadiwebsite</p><h1 className="mt-0.5 font-display text-2xl font-semibold text-wine-deep">{pageName}</h1></div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            {remainingViews !== null && <Link to="/membership" className="hidden rounded-full bg-gold-pale px-3 py-2 text-xs font-bold text-primary sm:block">{remainingViews} free views left</Link>}
            <button type="button" className="relative flex size-10 items-center justify-center rounded-full border border-border text-primary" aria-label="Notifications"><Bell className="size-4" /><span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-card" /></button>
            <Link to="/my-profile" className="size-10 overflow-hidden rounded-full border-2 border-gold"><img src={currentUserImage.url} alt="My profile" width={1152} height={1440} className="size-full object-cover object-top" /></Link>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}

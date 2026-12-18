import { ArrowRight, Crown, Eye, Heart, MessageCircle, Sparkles, UserRoundCheck } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProfileCard } from "@/components/profile-card";
import { currentUserImage, matchProfiles } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/_dashboard/dashboard")({
  head: () => ({
    meta: [
      { title: "My dashboard — shadiwebsite" },
      { name: "description", content: "Review your shadiwebsite profile, recommended matches, activity and membership." },
      { property: "og:title", content: "Your shadiwebsite dashboard" },
      { property: "og:description", content: "Your matches and profile activity in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { completion, membership, remainingViews, shortlisted, viewed, interests } = useDemo();
  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <section className="relative overflow-hidden rounded-[1.75rem] bg-wine-deep p-6 text-cream shadow-lift sm:p-8">
        <div className="absolute -right-16 -top-24 size-72 rounded-full border border-gold/20" /><div className="absolute -right-4 -top-12 size-48 rounded-full border border-gold/20" />
        <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5"><img src={currentUserImage.url} alt="Aarav Malhotra" width={1152} height={1440} className="size-20 rounded-2xl border-2 border-gold object-cover object-top sm:size-24" /><div><p className="flex items-center gap-2 text-xs font-semibold text-gold-light"><Sparkles className="size-3.5" /> Your daily introductions are here</p><h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Welcome back, Aarav.</h2><p className="mt-2 text-sm text-cream/65">A few new profiles share what matters to you.</p></div></div>
          <Link to="/matches" className="gold-button shrink-0">Discover matches <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Profile views", value: "38", note: "+8 this week", icon: Eye, to: "/viewed" },
          { label: "Free views remaining", value: remainingViews === null ? "∞" : String(remainingViews), note: membership === "Free" ? "Upgrade for unlimited" : "Unlimited with your plan", icon: Crown, to: "/membership" },
          { label: "Shortlisted", value: String(shortlisted.length), note: "Profiles you saved", icon: Heart, to: "/shortlisted" },
          { label: "Interests sent", value: String(interests.length), note: "Your thoughtful hellos", icon: MessageCircle, to: "/messages" },
        ].map((stat) => <Link key={stat.label} to={stat.to} className="surface-card group p-5 transition hover:-translate-y-0.5 hover:shadow-lift"><div className="flex items-center justify-between"><div className="flex size-10 items-center justify-center rounded-xl bg-gold-pale text-primary"><stat.icon className="size-4" /></div><ArrowRight className="size-4 text-gold transition group-hover:translate-x-1" /></div><p className="mt-5 font-display text-4xl font-semibold text-wine-deep">{stat.value}</p><p className="mt-1 text-xs font-bold text-foreground">{stat.label}</p><p className="mt-1 text-xs text-muted-foreground">{stat.note}</p></Link>)}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="surface-card p-6">
          <div className="flex items-start justify-between gap-4"><div><p className="eyebrow">Your profile</p><h2 className="mt-2 font-display text-3xl font-semibold text-wine-deep">Let people get to know you</h2></div><span className="font-display text-4xl font-semibold text-primary">{completion}%</span></div>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-cream-deep"><div className="h-full rounded-full bg-gold transition-all" style={{ width: `${completion}%` }} /></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2"><p className="flex items-center gap-2 rounded-xl bg-cream p-3 text-xs font-semibold text-muted-foreground"><UserRoundCheck className="size-4 text-success" /> Basics and career added</p><Link to="/complete-profile" className="flex items-center gap-2 rounded-xl bg-gold-pale p-3 text-xs font-bold text-primary">Complete family details <ArrowRight className="size-4" /></Link></div>
        </div>
        <div className="surface-card p-6"><div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-full bg-gold-pale text-primary"><Crown className="size-4" /></div><div><p className="text-xs text-muted-foreground">Current membership</p><h2 className="font-display text-2xl font-semibold text-wine-deep">{membership}</h2></div></div><p className="mt-4 text-sm leading-6 text-muted-foreground">{membership === "Free" ? `You can open ${remainingViews} more unique ${remainingViews === 1 ? "profile" : "profiles"}. Upgrade for unlimited discovery and contact access.` : "Your demo plan includes unlimited profile views and contact access."}</p><Link to="/membership" className="outline-button mt-5 w-full">{membership === "Free" ? "View upgrade options" : "Manage membership"}</Link></div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between"><div><p className="eyebrow">Recommended today</p><h2 className="mt-2 font-display text-3xl font-semibold text-wine-deep">Matches worth a closer look</h2></div><Link to="/matches" className="hidden text-xs font-bold text-primary sm:block">View all <ArrowRight className="ml-1 inline size-3" /></Link></div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{matchProfiles.slice(0, 3).map((profile) => <ProfileCard key={profile.id} profile={profile} />)}</div>
      </section>

      <section className="surface-card p-6"><div className="flex items-center justify-between"><h2 className="font-display text-3xl font-semibold text-wine-deep">Recent activity</h2><span className="text-xs text-muted-foreground">Demo activity</span></div><div className="mt-5 space-y-5">{[
        [Heart, "Somya’s profile is a 94% match", "Based on your preferences", "Today"],
        [Eye, `You’ve viewed ${viewed.length} unique ${viewed.length === 1 ? "profile" : "profiles"}`, "Your recently viewed list is up to date", "This week"],
        [MessageCircle, "Make your first conversation count", "Express interest to start a new connection", "Anytime"],
      ].map(([icon, title, text, time]) => { const Icon = icon as typeof Heart; return <div key={String(title)} className="flex gap-4 border-b border-border/70 pb-5 last:border-0 last:pb-0"><div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream text-primary"><Icon className="size-4" /></div><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-foreground">{String(title)}</p><p className="mt-1 text-xs text-muted-foreground">{String(text)}</p></div><span className="shrink-0 text-[0.65rem] text-muted-foreground">{String(time)}</span></div>; })}</div></section>
    </div>
  );
}

import { Eye } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProfileCard } from "@/components/profile-card";
import { matchProfiles } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/_dashboard/viewed")({
  head: () => ({
    meta: [
      { title: "Viewed profiles — shadiwebsite" },
      { name: "description", content: "Revisit the unique shadiwebsite profiles you have already opened." },
      { property: "og:title", content: "Your viewed shadiwebsite profiles" },
      { property: "og:description", content: "Return to profiles you have already explored." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ViewedPage,
});

function ViewedPage() {
  const { viewed, remainingViews } = useDemo();
  const profiles = matchProfiles.filter((profile) => viewed.includes(profile.id));
  return <div className="mx-auto max-w-7xl"><div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Your viewing history</p><h2 className="mt-2 font-display text-4xl font-semibold text-wine-deep">Recently viewed profiles</h2><p className="mt-2 text-sm text-muted-foreground">Previously opened profiles always remain available to revisit.</p></div>{remainingViews !== null && <span className="rounded-full bg-gold-pale px-4 py-2 text-xs font-bold text-primary">{remainingViews} free views left</span>}</div>{profiles.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">{profiles.map((profile) => <ProfileCard key={profile.id} profile={profile} />)}</div> : <div className="surface-card flex min-h-96 flex-col items-center justify-center p-8 text-center"><div className="flex size-16 items-center justify-center rounded-full bg-gold-pale text-primary"><Eye className="size-7" /></div><h2 className="mt-5 font-display text-4xl font-semibold text-wine-deep">No profiles viewed yet</h2><p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">Open a match’s full profile and it will appear here for easy access later.</p><Link to="/matches" className="primary-button mt-6">Find your matches</Link></div>}</div>;
}

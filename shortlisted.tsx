import { Heart } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProfileCard } from "@/components/profile-card";
import { matchProfiles } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/_dashboard/shortlisted")({
  head: () => ({
    meta: [
      { title: "Shortlisted profiles — shadiwebsite" },
      { name: "description", content: "Revisit the shadiwebsite profiles you saved for later." },
      { property: "og:title", content: "Your shadiwebsite shortlist" },
      { property: "og:description", content: "Keep your most interesting matches close." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShortlistedPage,
});

function ShortlistedPage() {
  const { shortlisted } = useDemo();
  const profiles = matchProfiles.filter((profile) => shortlisted.includes(profile.id));
  return <div className="mx-auto max-w-7xl"><div className="mb-7"><p className="eyebrow">Saved for later</p><h2 className="mt-2 font-display text-4xl font-semibold text-wine-deep">Your shortlist</h2><p className="mt-2 text-sm text-muted-foreground">Take your time. Revisit the people who caught your attention.</p></div>{profiles.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">{profiles.map((profile) => <ProfileCard key={profile.id} profile={profile} />)}</div> : <div className="surface-card flex min-h-96 flex-col items-center justify-center p-8 text-center"><div className="flex size-16 items-center justify-center rounded-full bg-gold-pale text-primary"><Heart className="size-7" /></div><h2 className="mt-5 font-display text-4xl font-semibold text-wine-deep">Your shortlist is waiting</h2><p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">Select the heart on any profile to keep it here. It’s a simple way to return to someone interesting.</p><Link to="/matches" className="primary-button mt-6">Explore matches</Link></div>}</div>;
}

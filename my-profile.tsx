import { BadgeCheck, BriefcaseBusiness, Camera, GraduationCap, Heart, MapPin, Pencil, UsersRound } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { currentUser, currentUserImage } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/_dashboard/my-profile")({
  head: () => ({
    meta: [
      { title: "My profile — shadiwebsite" },
      { name: "description", content: "Review your own shadiwebsite matrimonial profile and completion status." },
      { property: "og:title", content: "Your shadiwebsite profile" },
      { property: "og:description", content: "See how your story appears to potential matches." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyProfilePage,
});

function MyProfilePage() {
  const { completion } = useDemo();
  return <div className="mx-auto max-w-5xl space-y-6"><section className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft"><div className="h-28 bg-gold-pale" /><div className="px-6 pb-7 sm:px-8"><div className="-mt-16 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><img src={currentUserImage.url} alt="Aarav Malhotra" width={1152} height={1440} fetchPriority="high" className="size-36 rounded-3xl border-4 border-card object-cover object-top shadow-soft" /><Link to="/complete-profile" className="primary-button"><Pencil className="size-4" /> Edit profile</Link></div><div className="mt-5 flex items-center gap-2"><h2 className="font-display text-5xl font-semibold text-wine-deep">{currentUser.name}</h2><BadgeCheck className="size-6 fill-gold text-card" /></div><p className="mt-2 text-sm text-muted-foreground">Profile SW-100 · {currentUser.age} years · {currentUser.maritalStatus}</p><div className="mt-5 grid gap-3 text-sm sm:grid-cols-2"><p className="flex items-center gap-2"><MapPin className="size-4 text-gold" />{currentUser.location}, {currentUser.state}</p><p className="flex items-center gap-2"><BriefcaseBusiness className="size-4 text-gold" />{currentUser.profession}</p><p className="flex items-center gap-2"><GraduationCap className="size-4 text-gold" />{currentUser.education}, {currentUser.college}</p><p className="flex items-center gap-2"><UsersRound className="size-4 text-gold" />{currentUser.religion}, {currentUser.caste}</p></div></div></section><section className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]"><div className="surface-card p-6"><h3 className="font-display text-3xl font-semibold text-wine-deep">About me</h3><p className="mt-4 text-sm leading-8 text-muted-foreground">{currentUser.about}</p><div className="mt-5 flex flex-wrap gap-2">{currentUser.hobbies.map((hobby) => <span key={hobby} className="rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-primary">{hobby}</span>)}</div></div><div className="surface-card p-6"><Camera className="size-6 text-gold" /><h3 className="mt-4 font-display text-3xl font-semibold text-wine-deep">Profile strength</h3><p className="mt-2 font-display text-5xl font-semibold text-primary">{completion}%</p><div className="mt-3 h-2 rounded-full bg-cream-deep"><div className="h-full rounded-full bg-gold" style={{ width: `${completion}%` }} /></div><p className="mt-4 text-xs leading-5 text-muted-foreground">Complete your family and preference sections to help matches understand you better.</p></div></section><section className="surface-card p-6"><Heart className="size-6 text-gold" /><h3 className="mt-3 font-display text-3xl font-semibold text-wine-deep">What I’m looking for</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">A kind, curious person who values honest conversation, shared laughter and a warm connection with family. Preferred age {currentUser.partnerAge}; {currentUser.partnerEducation.toLowerCase()}.</p></section></div>;
}

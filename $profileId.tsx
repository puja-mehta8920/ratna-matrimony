import { BadgeCheck, BriefcaseBusiness, Crown, GraduationCap, Heart, LockKeyhole, MapPin, Send, ShieldCheck, UsersRound } from "lucide-react";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { getProfile } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";
import { UpgradeDialog } from "@/components/upgrade-dialog";

export const Route = createFileRoute("/_dashboard/profiles/$profileId")({
  loader: ({ params }) => {
    if (!getProfile(params.profileId)) throw notFound();
    return { profileId: params.profileId };
  },
  head: ({ loaderData }) => {
    const profile = loaderData ? getProfile(loaderData.profileId) : undefined;
    return { meta: [
      { title: profile ? `${profile.name} — shadiwebsite` : "Profile — shadiwebsite" },
      { name: "description", content: profile ? `View ${profile.name}’s matrimonial profile, background, family and partner preferences.` : "View a shadiwebsite profile." },
      { property: "og:title", content: profile ? `${profile.name} on shadiwebsite` : "shadiwebsite profile" },
      { property: "og:description", content: profile ? `${profile.age}, ${profile.profession}, ${profile.location}` : "A shadiwebsite member profile." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: ProfileDetailsPage,
  notFoundComponent: ProfileNotFound,
});

function ProfileNotFound() {
  const { profileId } = Route.useParams();
  return <div className="surface-card mx-auto max-w-xl p-8 text-center"><h2 className="font-display text-4xl font-semibold text-wine-deep">Profile not found</h2><p className="mt-3 text-sm text-muted-foreground">We couldn’t find “{profileId}”. It may be an invalid demo profile link.</p><Link to="/matches" className="primary-button mt-6">Back to matches</Link></div>;
}

function DetailRow({ label, value }: { label: string; value: string | number }) {
  return <div className="grid grid-cols-[0.85fr_1.15fr] gap-4 border-b border-border/70 py-3 text-sm last:border-0"><dt className="text-muted-foreground">{label}</dt><dd className="font-semibold text-foreground">{value}</dd></div>;
}

function ProfileDetailsPage() {
  const { profileId } = Route.useLoaderData();
  const profile = getProfile(profileId)!;
  const { shortlisted, toggleShortlist, interests, expressInterest, membership, canView, registerProfileView } = useDemo();
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const navigate = useNavigate();
  const saved = shortlisted.includes(profile.id);
  const interested = interests.includes(profile.id);
  const allowed = canView(profile.id);

  useEffect(() => { if (allowed) registerProfileView(profile.id); }, [profile.id, allowed, registerProfileView]);

  if (!allowed) return <div className="surface-card mx-auto max-w-xl p-8 text-center"><LockKeyhole className="mx-auto size-10 text-gold" /><h2 className="mt-4 font-display text-4xl font-semibold text-wine-deep">This profile is beyond your free limit</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">You’ve opened two unique profiles. Upgrade to view {profile.name} and continue discovering matches.</p><button type="button" onClick={() => setUpgradeOpen(true)} className="primary-button mt-6">View membership options</button><button type="button" onClick={() => void navigate({ to: "/matches" })} className="mt-4 block w-full text-sm font-bold text-primary">Back to matches</button><UpgradeDialog open={upgradeOpen} onOpenChange={setUpgradeOpen} /></div>;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-[30rem] bg-cream"><img src={profile.image} alt={`${profile.name}, ${profile.profession} from ${profile.location}`} width={1152} height={1440} fetchPriority="high" className="absolute inset-0 size-full object-cover object-top" /><span className="absolute left-5 top-5 rounded-full bg-card/95 px-3 py-1.5 text-xs font-bold text-primary shadow-xs">{profile.matchScore}% match</span></div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2"><p className="eyebrow">Profile SW-{String(profile.matchScore).padStart(3, "0")}</p>{profile.verified && <span className="flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-[0.65rem] font-bold text-success"><BadgeCheck className="size-3.5" /> Verified</span>}</div>
            <h2 className="mt-4 font-display text-5xl font-semibold text-wine-deep sm:text-6xl">{profile.name}</h2><p className="mt-3 text-lg text-muted-foreground">{profile.age} years · {profile.height} · {profile.maritalStatus}</p>
            <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2"><p className="flex items-center gap-2"><MapPin className="size-4 text-gold" /> {profile.location}, {profile.state}</p><p className="flex items-center gap-2"><BriefcaseBusiness className="size-4 text-gold" /> {profile.profession}</p><p className="flex items-center gap-2"><GraduationCap className="size-4 text-gold" /> {profile.education}</p><p className="flex items-center gap-2"><UsersRound className="size-4 text-gold" /> {profile.religion}, {profile.caste}</p></div>
            <p className="mt-7 border-l-2 border-gold pl-4 font-display text-2xl italic leading-8 text-wine-light">“Looking for a partnership built on kindness, respect and laughter.”</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><button type="button" onClick={() => { expressInterest(profile.id); toast.success(interested ? "Interest withdrawn in this demo" : `Interest sent to ${profile.name} in this demo`); }} className={interested ? "gold-button flex-1" : "primary-button flex-1"}><Send className="size-4" /> {interested ? "Interest sent" : "Express interest"}</button><button type="button" onClick={() => { toggleShortlist(profile.id); toast.success(saved ? "Removed from shortlist" : "Added to shortlist"); }} className="outline-button flex-1"><Heart className={saved ? "size-4 fill-current" : "size-4"} /> {saved ? "Shortlisted" : "Shortlist profile"}</button></div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-6">
          <section className="surface-card p-6"><h3 className="font-display text-3xl font-semibold text-wine-deep">About {profile.name.split(" ")[0]}</h3><p className="mt-4 text-sm leading-8 text-muted-foreground">{profile.about}</p><div className="mt-5 flex flex-wrap gap-2">{profile.hobbies.map((hobby) => <span key={hobby} className="rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-primary">{hobby}</span>)}</div></section>
          <section className="surface-card p-6"><h3 className="font-display text-3xl font-semibold text-wine-deep">Personal details</h3><dl className="mt-4"><DetailRow label="Age" value={`${profile.age} years`} /><DetailRow label="Height" value={profile.height} /><DetailRow label="Religion" value={profile.religion} /><DetailRow label="Caste / community" value={profile.caste} /><DetailRow label="Mother tongue" value={profile.motherTongue} /><DetailRow label="Marital status" value={profile.maritalStatus} /><DetailRow label="Location" value={`${profile.location}, ${profile.state}, India`} /></dl></section>
          <section className="surface-card p-6"><h3 className="font-display text-3xl font-semibold text-wine-deep">Education & career</h3><dl className="mt-4"><DetailRow label="Education" value={profile.education} /><DetailRow label="Institution" value={profile.college} /><DetailRow label="Profession" value={profile.profession} /><DetailRow label="Work" value={profile.company} /><DetailRow label="Annual income" value={profile.income} /></dl></section>
          <section className="surface-card p-6"><h3 className="font-display text-3xl font-semibold text-wine-deep">Family details</h3><dl className="mt-4"><DetailRow label="Father’s occupation" value={profile.fatherOccupation} /><DetailRow label="Mother’s occupation" value={profile.motherOccupation} /><DetailRow label="Family type" value={profile.familyType} /><DetailRow label="Family status" value={profile.familyStatus} /><DetailRow label="Siblings" value={profile.siblings} /></dl></section>
          <section className="surface-card p-6"><h3 className="font-display text-3xl font-semibold text-wine-deep">Partner preferences</h3><dl className="mt-4"><DetailRow label="Age range" value={profile.partnerAge} /><DetailRow label="Preferred location" value={profile.partnerLocation} /><DetailRow label="Education" value={profile.partnerEducation} /><DetailRow label="Marital status" value={profile.maritalStatus === "Divorced" ? "Open to discuss" : "Never married"} /></dl></section>
        </div>
        <aside className="space-y-6">
          <section className="surface-card p-6"><div className="flex size-11 items-center justify-center rounded-full bg-gold-pale text-primary"><LockKeyhole className="size-5" /></div><h3 className="mt-4 font-display text-3xl font-semibold text-wine-deep">Contact details</h3>{membership === "Free" ? <><p className="mt-3 text-sm leading-6 text-muted-foreground">Contact information is locked for free members. Upgrade to view details permitted by your membership.</p><div className="mt-5 space-y-2 rounded-xl bg-cream p-4 text-sm text-muted-foreground blur-sm select-none"><p>+91 90000 00000</p><p>demo@example.com</p></div><Link to="/membership" className="gold-button mt-5 w-full"><Crown className="size-4" /> Unlock with membership</Link></> : <><p className="mt-3 text-sm leading-6 text-muted-foreground">Your {membership} demo membership permits contact access.</p><div className="mt-5 space-y-3 rounded-xl bg-cream p-4 text-sm"><p className="font-semibold text-primary">Demo: +91 90000 00000</p><p className="break-all font-semibold text-primary">demo.{profile.id}@example.com</p></div><p className="mt-3 text-xs text-muted-foreground">Illustrative contact details only.</p></>}</section>
          <section className="rounded-2xl bg-wine-deep p-6 text-cream"><ShieldCheck className="size-6 text-gold-light" /><h3 className="mt-4 font-display text-2xl font-semibold">Your privacy matters</h3><p className="mt-2 text-xs leading-6 text-cream/65">Never share financial information or identity documents with another member. Identity documents uploaded for verification never appear here.</p></section>
        </aside>
      </div>
    </div>
  );
}

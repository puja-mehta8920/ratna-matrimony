import { BadgeCheck, Crown, Heart, LockKeyhole, MapPin } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import type { Profile } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";
import { cn } from "@/lib/utils";
import { UpgradeDialog } from "@/components/upgrade-dialog";

export function ProfileCard({ profile, priority = false }: { profile: Profile; priority?: boolean }) {
  const { shortlisted, toggleShortlist, registerProfileView, membership, viewed, remainingViews } = useDemo();
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const navigate = useNavigate({ from: "/matches" });
  const isShortlisted = shortlisted.includes(profile.id);
  const locked = membership === "Free" && (remainingViews ?? 0) === 0 && !viewed.includes(profile.id);

  const openProfile = () => {
    if (registerProfileView(profile.id)) {
      void navigate({ to: "/profiles/$profileId", params: { profileId: profile.id } });
    } else {
      setUpgradeOpen(true);
    }
  };

  const handleShortlist = () => {
    toggleShortlist(profile.id);
    toast.success(isShortlisted ? `${profile.name} removed from shortlist` : `${profile.name} added to your shortlist`);
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/4.35] overflow-hidden bg-cream">
        <img
          src={profile.image}
          alt={`${profile.name}, ${profile.profession} from ${profile.location}`}
          width={1152}
          height={1440}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className={cn("size-full object-cover object-top transition duration-500 group-hover:scale-[1.03]", locked && "blur-md")}
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="rounded-full bg-card/95 px-3 py-1.5 text-xs font-bold text-primary shadow-xs backdrop-blur">
            {profile.matchScore}% match
          </span>
          <button
            type="button"
            onClick={handleShortlist}
            className={cn("flex size-10 items-center justify-center rounded-full bg-card/95 shadow-xs transition hover:scale-105", isShortlisted ? "text-primary" : "text-muted-foreground")}
            aria-label={isShortlisted ? `Remove ${profile.name} from shortlist` : `Shortlist ${profile.name}`}
            aria-pressed={isShortlisted}
          >
            <Heart className={cn("size-5", isShortlisted && "fill-current")} />
          </button>
        </div>
        {locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-wine-deep/35 p-6 text-center text-primary-foreground">
            <LockKeyhole className="mb-3 size-8 text-gold-light" />
            <p className="font-display text-2xl font-semibold">Profile locked</p>
            <p className="mt-1 text-xs text-primary-foreground/85">Upgrade to view this match</p>
          </div>
        )}
        <div className="absolute bottom-3 left-4 flex items-center gap-2 text-xs font-medium text-primary-foreground">
          <span className={cn("size-2 rounded-full", profile.online ? "bg-success" : "bg-gold-light")} />
          <span className="rounded-full bg-wine-deep/65 px-2.5 py-1 backdrop-blur">{profile.online ? "Online now" : "Active this week"}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1.5">
          <h3 className="font-display text-[1.75rem] font-semibold leading-tight text-wine-deep">{profile.name}, {profile.age}</h3>
          {profile.verified && <BadgeCheck className="size-5 shrink-0 fill-gold text-card" aria-label="Verified profile" />}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4 text-gold" />{profile.location} · {profile.height}</p>
        <p className="mt-3 text-sm font-semibold text-foreground">{profile.profession}</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{profile.education} · {profile.religion}, {profile.caste}</p>
        <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
          <button type="button" onClick={locked ? () => setUpgradeOpen(true) : openProfile} className="primary-button h-11 px-4 text-xs">
            {locked ? <><Crown className="size-4" /> Upgrade to view</> : "View profile"}
          </button>
          <button type="button" onClick={handleShortlist} className="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition hover:bg-cream" aria-label={isShortlisted ? `Unsave ${profile.name}` : `Save ${profile.name}`}>
            <Heart className={cn("size-4", isShortlisted && "fill-current")} />
          </button>
        </div>
      </div>
      <UpgradeDialog open={upgradeOpen} onOpenChange={setUpgradeOpen} />
    </article>
  );
}

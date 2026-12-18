import { BadgeCheck, Heart, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";
import { successStoryImage } from "@/lib/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us — shadiwebsite" },
      { name: "description", content: "Learn about shadiwebsite’s thoughtful, privacy-first approach to meaningful matrimonial connections." },
      { property: "og:title", content: "About shadiwebsite" },
      { property: "og:description", content: "A more thoughtful way to find a life partner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Heart, title: "Intention over volume", text: "We design for meaningful introductions, not endless swiping. Every feature encourages a more thoughtful next step." },
  { icon: ShieldCheck, title: "Privacy by default", text: "You choose what to share and when. Sensitive documents stay private and contact details remain membership-protected." },
  { icon: BadgeCheck, title: "Authenticity matters", text: "Verification cues, complete profiles and useful context help you approach every introduction with greater confidence." },
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our purpose" title="Because finding a life partner should feel deeply human." description="shadiwebsite brings together thoughtful technology and the warmth of personal introductions, helping you meet someone who understands your world." />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="relative">
          <div className="absolute -inset-4 -rotate-2 rounded-[2rem] border border-gold/30" />
          <img src={successStoryImage.url} alt="A couple laughing together on their wedding day" width={1472} height={1104} fetchPriority="high" className="relative aspect-[4/3.4] w-full rounded-[2rem] object-cover shadow-lift" />
        </div>
        <div className="lg:pl-6">
          <p className="eyebrow">A little more thought</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-wine-deep sm:text-5xl">Beyond a checklist.<br />Toward a real connection.</h2>
          <p className="mt-6 text-sm leading-7 text-muted-foreground sm:text-base">A matrimonial profile can tell you someone’s age, education and city. But a good partnership is also about values, communication, family, ambitions and the small things that make everyday life feel shared.</p>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">That’s why our experience makes room for the whole person. We help you look beyond a photograph, discover what you have in common and begin a conversation with clarity and confidence.</p>
          <div className="mt-7 flex items-center gap-3 rounded-2xl bg-gold-pale p-5"><Sparkles className="size-6 shrink-0 text-primary" /><p className="font-display text-2xl font-semibold text-wine-deep">The right match is felt, not just filtered.</p></div>
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">What guides us</p><h2 className="mt-3 font-display text-4xl font-semibold text-wine-deep sm:text-5xl">Built around what matters</h2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">{values.map((value) => <article key={value.title} className="surface-card p-7"><div className="flex size-12 items-center justify-center rounded-full bg-gold-pale text-primary"><value.icon className="size-5" /></div><h3 className="mt-5 font-display text-3xl font-semibold text-wine-deep">{value.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{value.text}</p></article>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] bg-wine-deep p-8 text-cream sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><UsersRound className="size-8 text-gold-light" /><h2 className="mt-4 font-display text-4xl font-semibold">Your next chapter starts with you.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-cream/65">Create a profile that feels true to who you are and discover introductions worth exploring.</p></div>
          <Link to="/register" className="gold-button shrink-0 px-8">Create your profile</Link>
        </div>
      </section>
    </>
  );
}

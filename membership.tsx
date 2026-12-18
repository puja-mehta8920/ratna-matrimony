import { Check, Crown, ShieldCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";
import { PricingCard } from "@/components/pricing-card";
import { plans } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership plans — shadiwebsite" },
      { name: "description", content: "Compare Gold, Diamond and Platinum demo membership plans and choose how you want to connect." },
      { property: "og:title", content: "shadiwebsite membership plans" },
      { property: "og:description", content: "More conversations, more contact access, more possibilities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MembershipPage,
});

function MembershipPage() {
  const { membership, remainingViews } = useDemo();
  return (
    <>
      <PageHero eyebrow="Membership" title="More ways to turn a match into a conversation." description="Choose a plan that fits your journey. Every paid demo plan includes unlimited profile views and unlimited messaging.">
        <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-primary"><span className="rounded-full bg-card px-4 py-2 shadow-xs">Current plan: {membership}</span>{remainingViews !== null && <span className="rounded-full bg-gold-pale px-4 py-2">{remainingViews} free profile views remaining</span>}</div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">{plans.map((plan) => <PricingCard key={plan.id} plan={plan} />)}</div>
        <div className="mt-10 grid gap-4 rounded-2xl border border-gold/25 bg-cream p-6 text-sm text-muted-foreground sm:grid-cols-3">
          <p className="flex items-center gap-3"><Check className="size-5 shrink-0 text-success" /> Sample prices in Indian rupees</p>
          <p className="flex items-center gap-3"><ShieldCheck className="size-5 shrink-0 text-success" /> Demo checkout, no real charge</p>
          <p className="flex items-center gap-3"><Crown className="size-5 shrink-0 text-success" /> Upgrade instantly in the demo</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="text-center"><p className="eyebrow">Good to know</p><h2 className="mt-3 font-display text-4xl font-semibold text-wine-deep">Membership questions</h2></div>
        <div className="mt-8 space-y-3">
          {[
            ["What changes after I upgrade?", "Your demo membership unlocks every profile, removes the two-profile viewing limit and displays the demo contact details on profile pages."],
            ["Does this checkout process a real payment?", "No. This is a frontend demonstration only. The checkout validates sample inputs and updates your local demo membership without charging you."],
            ["Can I keep using a profile I already opened?", "Yes. Previously opened unique profiles remain accessible to free members. The two-profile limit counts unique profiles, not repeat visits."],
          ].map(([question, answer]) => <details key={question} className="group rounded-2xl border border-border bg-card p-5 shadow-xs"><summary className="cursor-pointer list-none font-semibold text-wine-deep">{question}<span className="float-right text-gold transition group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}
        </div>
      </section>
    </>
  );
}

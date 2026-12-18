import { Check, Crown } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { Plan } from "@/lib/data";
import { cn } from "@/lib/utils";

export function PricingCard({ plan }: { plan: Plan }) {
  return (
    <article className={cn("relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift", plan.badge ? "border-gold" : "border-border")}>
      {plan.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-wine-deep">
          {plan.badge}
        </div>
      )}
      <div className="text-center">
        <h3 className="mt-2 font-display text-3xl font-semibold text-wine-deep">{plan.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{plan.duration}</p>
        <div className="mt-5 flex items-center justify-center gap-2 text-xs">
          <span className="font-bold text-success">{plan.discount}</span>
          <span className="text-muted-foreground line-through">₹{plan.originalPrice.toLocaleString("en-IN")}</span>
        </div>
        <p className="mt-1 font-display text-5xl font-semibold tracking-tight text-wine-deep">₹{plan.price.toLocaleString("en-IN")}</p>
        <p className="mt-2 text-xs text-muted-foreground">₹{plan.monthly} per month</p>
        <Link to="/payment" search={{ plan: plan.id }} className={cn("mt-6 w-full", plan.badge ? "gold-button" : "outline-button")}>
          Continue
        </Link>
        <p className="mt-3 text-[0.68rem] leading-4 text-muted-foreground">Demo plan · No payment is collected</p>
      </div>
      <div className="my-5 h-px bg-border" />
      <ul className="space-y-3.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-sm leading-5 text-foreground">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success"><Check className="size-3" /></span>
            {feature}
          </li>
        ))}
      </ul>
      {plan.badge === "Best Value" && <p className="mt-auto pt-5 text-center text-xs font-semibold text-primary"><Crown className="mr-1 inline size-3.5 text-gold" /> Our most complete experience</p>}
    </article>
  );
}

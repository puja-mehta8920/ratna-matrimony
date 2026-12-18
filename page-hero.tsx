import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-gold/20 bg-cream py-14 sm:py-20">
      <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-gold/20" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-8 -top-20 size-52 rounded-full border border-gold/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">{eyebrow}</p>
        <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-wine-deep sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
        {children}
      </div>
    </section>
  );
}

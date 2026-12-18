import { BadgeCheck, Heart, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import { successStoryImage } from "@/lib/data";

export function AuthLayout({ eyebrow, title, description, children, wide = false }: { eyebrow: string; title: string; description: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8 lg:py-16">
      <aside className="relative hidden overflow-hidden rounded-[2rem] bg-wine-deep lg:block">
        <img src={successStoryImage.url} alt="A happy couple beginning their married life" width={1472} height={1104} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-deep via-wine-deep/65 to-wine-deep/5" />
        <div className="relative flex h-full min-h-[38rem] flex-col justify-end p-9 text-cream">
          <Heart className="size-8 fill-gold text-gold" />
          <blockquote className="mt-5 font-display text-4xl font-medium leading-tight">“The right beginning can change your whole life.”</blockquote>
          <p className="mt-4 text-sm leading-6 text-cream/70">Build a genuine profile, explore thoughtful matches and move forward at your own pace.</p>
          <div className="mt-7 flex gap-5 text-xs font-semibold text-gold-light"><span className="flex items-center gap-1.5"><BadgeCheck className="size-4" /> Verified cues</span><span className="flex items-center gap-1.5"><ShieldCheck className="size-4" /> Private by design</span></div>
        </div>
      </aside>
      <section className={wide ? "w-full" : "mx-auto w-full max-w-xl lg:px-6"}>
        <div className="mb-8"><p className="eyebrow">{eyebrow}</p><h1 className="mt-3 font-display text-5xl font-semibold leading-tight text-wine-deep">{title}</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p></div>
        {children}
      </section>
    </div>
  );
}

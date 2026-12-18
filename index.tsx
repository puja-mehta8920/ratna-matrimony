import { ArrowRight, BadgeCheck, ChevronDown, Heart, Search, ShieldCheck, Sparkles, Star, UsersRound } from "lucide-react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { ProfileCard } from "@/components/profile-card";
import { cities, heroCoupleImage, matchProfiles, successStoryImage } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "shadiwebsite — Where your forever begins" },
      { name: "description", content: "Meet compatible people who share your values, dreams and vision for a beautiful life together." },
      { property: "og:title", content: "shadiwebsite — Where your forever begins" },
      { property: "og:description", content: "Thoughtful introductions. Genuine profiles. Meaningful connections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const [gender, setGender] = useState("Female");
  const [minAge, setMinAge] = useState("24");
  const [maxAge, setMaxAge] = useState("32");
  const [location, setLocation] = useState("");

  const searchMatches = (event: FormEvent) => {
    event.preventDefault();
    void navigate({
      to: "/matches",
      search: { gender, minAge: Number(minAge), maxAge: Number(maxAge), location: location || undefined },
    });
  };

  return (
    <>
      <section className="relative overflow-x-clip bg-cream">
        <div className="pointer-events-none absolute left-0 top-10 size-72 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 top-24 size-72 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-[0.93fr_1.07fr] lg:min-h-[42rem] lg:px-8 lg:pb-28 lg:pt-16">
          <div className="relative z-10 animate-fade-up">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-card/70 px-4 py-2 text-xs font-bold text-primary shadow-xs"><Sparkles className="size-3.5 text-gold" /> Where compatibility meets connection</div>
            <h1 className="font-display text-[3.65rem] font-semibold leading-[0.93] tracking-[-0.035em] text-wine-deep sm:text-7xl lg:text-[5.25rem]">
              Some stories<br />begin with<br /><span className="relative italic text-primary">a simple hello.<svg viewBox="0 0 280 16" className="absolute -bottom-3 left-0 w-full text-gold" aria-hidden="true"><path d="M4 11C75 2 190 2 276 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></span>
            </h1>
            <p className="mt-8 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">Discover people who share your values, your dreams, and your idea of a beautiful life. Because the right match changes everything.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/register" className="primary-button px-7">Begin your journey <ArrowRight className="size-4" /></Link>
              <Link to="/about" className="inline-flex h-12 items-center gap-2 px-2 text-sm font-bold text-primary hover:text-wine-light">Our approach <span className="flex size-8 items-center justify-center rounded-full border border-primary/20"><ArrowRight className="size-3.5" /></span></Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-muted-foreground">
              <span className="flex items-center gap-2"><BadgeCheck className="size-4 text-gold" /> Thoughtfully verified</span>
              <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-gold" /> Privacy first</span>
              <span className="flex items-center gap-2"><Heart className="size-4 text-gold" /> Genuine intentions</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
            <div className="absolute -inset-5 rotate-3 rounded-[2.5rem] border border-gold/30" aria-hidden="true" />
            <div className="relative aspect-[4/3.45] overflow-hidden rounded-[2rem] shadow-lift">
              <img src={heroCoupleImage.url} alt="A couple sharing a joyful moment at their wedding" width={1536} height={1024} fetchPriority="high" className="size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/25 to-transparent" />
            </div>
            <div className="absolute -bottom-7 -left-3 animate-float rounded-2xl border border-gold/25 bg-card p-4 shadow-lift sm:-left-8 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-gold-pale text-primary"><Heart className="size-5 fill-current" /></div>
                <div><p className="font-display text-xl font-semibold text-wine-deep">Made for each other</p><p className="mt-0.5 text-xs text-muted-foreground">One meaningful match at a time</p></div>
              </div>
            </div>
            <div className="absolute -right-2 top-6 hidden rounded-2xl border border-gold/25 bg-card/95 px-4 py-3 shadow-soft backdrop-blur sm:block">
              <div className="flex items-center gap-1 text-gold">{[1, 2, 3, 4, 5].map((star) => <Star key={star} className="size-3.5 fill-current" />)}</div>
              <p className="mt-1.5 text-xs font-bold text-wine-deep">“We just knew.”</p>
            </div>
          </div>
        </div>
        <form onSubmit={searchMatches} className="relative z-20 mx-auto -mb-16 grid w-[calc(100%-2rem)] max-w-6xl gap-4 rounded-2xl border border-gold/20 bg-card p-5 shadow-lift sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr_auto] lg:items-end lg:p-6">
          <div><label htmlFor="hero-gender" className="mb-2 block text-xs font-bold text-wine-deep">I’m looking for</label><div className="relative"><select id="hero-gender" value={gender} onChange={(event) => setGender(event.target.value)} className="h-12 w-full appearance-none rounded-xl border border-border bg-background px-4 text-sm outline-hidden focus:border-gold"><option>Female</option><option>Male</option></select><ChevronDown className="pointer-events-none absolute right-3 top-3.5 size-4 text-muted-foreground" /></div></div>
          <div><label htmlFor="hero-min-age" className="mb-2 block text-xs font-bold text-wine-deep">From age</label><select id="hero-min-age" value={minAge} onChange={(event) => setMinAge(event.target.value)} className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-hidden focus:border-gold">{[22, 24, 26, 28, 30].map((age) => <option key={age}>{age}</option>)}</select></div>
          <div><label htmlFor="hero-max-age" className="mb-2 block text-xs font-bold text-wine-deep">To age</label><select id="hero-max-age" value={maxAge} onChange={(event) => setMaxAge(event.target.value)} className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-hidden focus:border-gold">{[28, 30, 32, 34, 36].map((age) => <option key={age}>{age}</option>)}</select></div>
          <div><label htmlFor="hero-location" className="mb-2 block text-xs font-bold text-wine-deep">Location</label><select id="hero-location" value={location} onChange={(event) => setLocation(event.target.value)} className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-hidden focus:border-gold"><option value="">Anywhere in India</option>{cities.map((city) => <option key={city}>{city}</option>)}</select></div>
          <button type="submit" className="gold-button px-7"><Search className="size-4" /> Find matches</button>
        </form>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-border rounded-2xl border border-border/70 bg-card px-4 py-7 shadow-soft sm:grid-cols-4">
          {[ ["10k+", "Thoughtful profiles"], ["4.8/5", "Member rating"], ["92%", "Complete profiles"], ["24/7", "Privacy controls"] ].map(([value, label]) => <div key={label} className="px-3 text-center"><p className="font-display text-4xl font-semibold text-primary">{value}</p><p className="mt-1 text-xs font-medium text-muted-foreground">{label}</p></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="eyebrow">Curated for you</p><h2 className="mt-3 font-display text-4xl font-semibold text-wine-deep sm:text-5xl">People you may love meeting</h2><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">A few thoughtfully selected profiles based on shared values and preferences.</p></div>
          <Link to="/matches" className="outline-button shrink-0">Explore all matches <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{matchProfiles.slice(0, 4).map((profile) => <ProfileCard key={profile.id} profile={profile} />)}</div>
        <p className="mt-5 text-center text-xs text-muted-foreground">Demo profiles with original AI-generated portraits.</p>
      </section>

      <section className="bg-wine-deep py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-light">Simple by design</p><h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">From a profile to a partnership</h2><p className="mt-4 text-sm leading-7 text-cream/65">No noise. No pressure. Just a thoughtful path to meeting someone who feels right.</p></div>
          <div className="relative mt-14 grid gap-8 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-gold/35 md:block" />
            {[
              { number: "01", title: "Tell your story", text: "Create a profile that reflects who you are, what matters to you and what you’re looking for.", icon: UsersRound },
              { number: "02", title: "Discover your people", text: "Explore compatible matches with useful filters and richer, more personal profiles.", icon: Search },
              { number: "03", title: "Start a conversation", text: "Express interest, connect with intention and see where a simple hello takes you.", icon: Heart },
            ].map((step) => <div key={step.number} className="relative text-center"><div className="relative mx-auto flex size-16 items-center justify-center rounded-full border border-gold/40 bg-wine-deep text-gold-light"><step.icon className="size-6" /><span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-wine-deep">{step.number}</span></div><h3 className="mt-6 font-display text-3xl font-semibold">{step.title}</h3><p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-cream/60">{step.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="relative"><div className="absolute -bottom-5 -left-5 size-40 rounded-bl-[3rem] border-b-2 border-l-2 border-gold" /><img src={successStoryImage.url} alt="A happy newly married couple walking together" width={1472} height={1104} loading="lazy" className="relative aspect-[4/3.6] w-full rounded-[2rem] object-cover shadow-lift" /><div className="absolute -bottom-6 right-5 rounded-xl bg-gold px-5 py-4 text-wine-deep shadow-soft"><p className="font-display text-2xl font-bold">Riya & Arjun</p><p className="text-xs font-semibold">A demo success story</p></div></div>
        <div className="lg:pl-8"><p className="eyebrow">A beautiful beginning</p><div className="mt-5 flex gap-1 text-gold">{[1, 2, 3, 4, 5].map((star) => <Star key={star} className="size-4 fill-current" />)}</div><blockquote className="mt-5 font-display text-4xl font-medium leading-[1.15] text-wine-deep sm:text-5xl">“We matched over shared values, but it was the ease of our first conversation that made everything feel different.”</blockquote><p className="mt-6 text-sm leading-7 text-muted-foreground">Their story is illustrative, created to show the kind of meaningful connection shadiwebsite is designed to support.</p><Link to="/register" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-wine-light">Write your own story <ArrowRight className="size-4" /></Link></div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8"><div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gold-pale px-6 py-12 text-center sm:px-12 sm:py-16"><div className="absolute -left-12 -top-16 size-52 rounded-full border border-gold/30" /><div className="absolute -bottom-20 -right-10 size-64 rounded-full border border-gold/30" /><Heart className="mx-auto size-8 fill-primary text-primary" /><h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-semibold text-wine-deep sm:text-5xl">Your person could be one hello away.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground">Create your profile today and take the first thoughtful step toward your next chapter.</p><Link to="/register" className="primary-button mt-7 px-8">Create your free profile <ArrowRight className="size-4" /></Link></div></section>
    </>
  );
}

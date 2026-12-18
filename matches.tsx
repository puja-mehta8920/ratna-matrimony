import { ChevronDown, Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { ProfileCard } from "@/components/profile-card";
import { inputClass, selectClass } from "@/components/form-controls";
import { cities, educationOptions, matchProfiles, professionOptions, religions } from "@/lib/data";
import { matchSearchSchema } from "@/lib/match-search";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/_dashboard/matches")({
  validateSearch: matchSearchSchema,
  head: () => ({
    meta: [
      { title: "Browse matches — shadiwebsite" },
      { name: "description", content: "Search and filter thoughtful matrimonial profiles by age, location, community, education and profession." },
      { property: "og:title", content: "Discover your shadiwebsite matches" },
      { property: "og:description", content: "Explore profiles that share your values and preferences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MatchesPage,
});

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  const id = `filter-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return <div><label htmlFor={id} className="mb-2 block text-xs font-bold text-foreground">{label}</label><div className="relative"><select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={selectClass}><option value="">Any</option>{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-4 size-4 text-muted-foreground" /></div></div>;
}

function MatchesPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/matches" });
  const { remainingViews, membership } = useDemo();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const minAge = Math.max(18, Math.min(80, search.minAge ?? 18));
  const maxAge = Math.max(minAge, Math.min(90, search.maxAge ?? 60));
  const update = (key: string, value: string | number) => void navigate({ search: (previous) => ({ ...previous, [key]: value || undefined }) });
  const reset = () => void navigate({ search: {} });

  const results = useMemo(() => {
    const query = (search.q ?? "").toLowerCase().trim();
    const filtered = matchProfiles.filter((profile) => {
      const haystack = `${profile.name} ${profile.caste} ${profile.profession} ${profile.location}`.toLowerCase();
      return (!query || haystack.includes(query)) &&
        (!search.gender || profile.gender === search.gender) &&
        (!search.religion || profile.religion === search.religion) &&
        (!search.caste || profile.caste === search.caste) &&
        (!search.maritalStatus || profile.maritalStatus === search.maritalStatus) &&
        (!search.location || profile.location === search.location) &&
        (!search.education || profile.education === search.education) &&
        (!search.profession || profile.profession === search.profession) &&
        (!search.income || (search.income === "20+" ? !/^(₹5|₹10|₹15)/.test(profile.income) : profile.income !== "Not specified")) &&
        profile.age >= minAge && profile.age <= maxAge;
    });
    return [...filtered].sort((a, b) => search.sort === "name" ? a.name.localeCompare(b.name) : search.sort === "age" ? a.age - b.age : b.matchScore - a.matchScore);
  }, [search, minAge, maxAge]);

  const filterContent = <div className="space-y-5">
    <div><label htmlFor="match-query" className="mb-2 block text-xs font-bold text-foreground">Search profiles</label><div className="relative"><Search className="absolute left-3.5 top-4 size-4 text-muted-foreground" /><input id="match-query" value={search.q ?? ""} onChange={(event) => update("q", event.target.value)} className={`${inputClass} pl-10`} placeholder="Name, city, profession…" /></div></div>
    <div className="grid grid-cols-2 gap-3"><div><label htmlFor="filter-min-age" className="mb-2 block text-xs font-bold">Min age</label><input id="filter-min-age" type="number" min={18} max={80} value={minAge} onChange={(event) => update("minAge", Number(event.target.value))} className={inputClass} /></div><div><label htmlFor="filter-max-age" className="mb-2 block text-xs font-bold">Max age</label><input id="filter-max-age" type="number" min={minAge} max={90} value={maxAge} onChange={(event) => update("maxAge", Number(event.target.value))} className={inputClass} /></div></div>
    <FilterSelect label="Gender" value={search.gender ?? ""} options={["Female", "Male"]} onChange={(value) => update("gender", value)} />
    <FilterSelect label="Religion" value={search.religion ?? ""} options={religions} onChange={(value) => update("religion", value)} />
    <FilterSelect label="Caste / community" value={search.caste ?? ""} options={[...new Set(matchProfiles.map((profile) => profile.caste))]} onChange={(value) => update("caste", value)} />
    <FilterSelect label="Marital status" value={search.maritalStatus ?? ""} options={["Never Married", "Divorced"]} onChange={(value) => update("maritalStatus", value)} />
    <FilterSelect label="Location" value={search.location ?? ""} options={cities} onChange={(value) => update("location", value)} />
    <FilterSelect label="Education" value={search.education ?? ""} options={educationOptions} onChange={(value) => update("education", value)} />
    <FilterSelect label="Profession" value={search.profession ?? ""} options={professionOptions} onChange={(value) => update("profession", value)} />
    <FilterSelect label="Income" value={search.income ?? ""} options={["Specified", "20+"]} onChange={(value) => update("income", value)} />
    <button type="button" onClick={reset} className="outline-button w-full"><RotateCcw className="size-4" /> Clear all filters</button>
  </div>;

  return (
    <div className="mx-auto max-w-[90rem]">
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-gold/25 bg-gold-pale/60 p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-bold text-wine-deep">{membership === "Free" ? `${remainingViews} of 2 free profile views remaining` : `${membership} membership · Unlimited profile views`}</p><p className="mt-1 text-xs text-muted-foreground">Repeat visits to an opened profile don’t use another free view.</p></div>{membership === "Free" && <Link to="/membership" className="gold-button h-10 px-5 text-xs">Upgrade membership</Link>}</div>
      <div className="grid gap-6 xl:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="hidden h-fit surface-card p-5 xl:sticky xl:top-28 xl:block"><div className="mb-5 flex items-center gap-2 border-b border-border pb-4"><SlidersHorizontal className="size-4 text-gold" /><h2 className="font-display text-2xl font-semibold text-wine-deep">Refine your matches</h2></div>{filterContent}</aside>
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="font-display text-3xl font-semibold text-wine-deep">{results.length} thoughtful {results.length === 1 ? "match" : "matches"}</p><p className="mt-1 text-xs text-muted-foreground">Based on your selected preferences</p></div><div className="flex gap-2"><button type="button" onClick={() => setFiltersOpen(true)} className="outline-button h-11 px-4 xl:hidden"><Filter className="size-4" /> Filters</button><div className="relative"><select aria-label="Sort matches" value={search.sort ?? "match"} onChange={(event) => update("sort", event.target.value)} className={`${selectClass} h-11 w-44`}><option value="match">Best match</option><option value="age">Age: low to high</option><option value="name">Name: A to Z</option></select><ChevronDown className="pointer-events-none absolute right-3 top-3.5 size-4 text-muted-foreground" /></div></div></div>
          {results.length > 0 ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">{results.map((profile, index) => <ProfileCard key={profile.id} profile={profile} priority={index < 2} />)}</div> : <div className="surface-card flex min-h-96 flex-col items-center justify-center p-8 text-center"><Search className="size-10 text-gold" /><h2 className="mt-4 font-display text-3xl font-semibold text-wine-deep">No profiles match every filter</h2><p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Try widening the age range or removing a preference to discover more people.</p><button type="button" onClick={reset} className="primary-button mt-6">Clear filters</button></div>}
        </div>
      </div>
      {filtersOpen && <div className="fixed inset-0 z-50 bg-wine-deep/45 backdrop-blur-sm xl:hidden" onClick={() => setFiltersOpen(false)}><aside className="ml-auto h-full w-[22rem] max-w-[92vw] overflow-y-auto bg-background p-5 shadow-lift" onClick={(event) => event.stopPropagation()}><div className="mb-5 flex items-center justify-between"><h2 className="font-display text-3xl font-semibold text-wine-deep">Filters</h2><button type="button" onClick={() => setFiltersOpen(false)} className="flex size-10 items-center justify-center rounded-full border" aria-label="Close filters"><X className="size-4" /></button></div>{filterContent}<button type="button" onClick={() => setFiltersOpen(false)} className="primary-button mt-5 w-full">Show {results.length} matches</button></aside></div>}
    </div>
  );
}

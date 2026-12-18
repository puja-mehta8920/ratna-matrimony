import { Camera, Check, FileUp, Save, ShieldCheck, UserRoundCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Field, inputClass, selectClass } from "@/components/form-controls";
import { currentUser, currentUserImage, religions } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/_dashboard/complete-profile")({
  head: () => ({
    meta: [
      { title: "Complete your profile — shadiwebsite" },
      { name: "description", content: "Add your background, career, family, preferences and photos to your shadiwebsite profile." },
      { property: "og:title", content: "Complete your shadiwebsite profile" },
      { property: "og:description", content: "Share the details that help meaningful matches know you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CompleteProfilePage,
});

function FormSection({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <section className="surface-card p-6"><div className="mb-6 border-b border-border pb-4"><h2 className="font-display text-3xl font-semibold text-wine-deep">{title}</h2><p className="mt-1 text-xs text-muted-foreground">{description}</p></div>{children}</section>;
}

function CompleteProfilePage() {
  const { completion, setCompletion } = useDemo();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [documentName, setDocumentName] = useState("");
  const [additionalCount, setAdditionalCount] = useState(0);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setCompletion(100);
    toast.success("Your demo profile has been saved");
  };

  return (
    <form onSubmit={save} className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="space-y-6">
        <FormSection title="Basic information" description="The essentials that appear on your profile.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Full name" htmlFor="profile-name"><input id="profile-name" required maxLength={80} className={inputClass} defaultValue={currentUser.name} /></Field>
            <Field label="Age" htmlFor="profile-age"><input id="profile-age" required type="number" min={18} max={100} className={inputClass} defaultValue={currentUser.age} /></Field>
            <Field label="Gender" htmlFor="profile-gender"><select id="profile-gender" className={selectClass} defaultValue={currentUser.gender}><option>Female</option><option>Male</option></select></Field>
            <Field label="Height" htmlFor="profile-height"><select id="profile-height" className={selectClass} defaultValue={currentUser.height}>{[`5'0"`, `5'3"`, `5'6"`, `5'9"`, `5'11"`, `6'0"`].map((height) => <option key={height}>{height}</option>)}</select></Field>
            <Field label="Religion" htmlFor="profile-religion"><select id="profile-religion" className={selectClass} defaultValue={currentUser.religion}>{religions.map((religion) => <option key={religion}>{religion}</option>)}</select></Field>
            <Field label="Caste / community" htmlFor="profile-caste"><input id="profile-caste" required maxLength={80} className={inputClass} defaultValue={currentUser.caste} /></Field>
            <Field label="Marital status" htmlFor="profile-marital"><select id="profile-marital" className={selectClass} defaultValue={currentUser.maritalStatus}><option>Never Married</option><option>Divorced</option><option>Widowed</option><option>Awaiting Divorce</option><option>Annulled</option></select></Field>
            <Field label="Mother tongue" htmlFor="profile-language"><input id="profile-language" required className={inputClass} defaultValue={currentUser.motherTongue} /></Field>
          </div>
        </FormSection>
        <FormSection title="Education & career" description="Share your learning and professional journey.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><Field label="Highest education" htmlFor="profile-education"><input id="profile-education" required className={inputClass} defaultValue={currentUser.education} /></Field><Field label="College / institution" htmlFor="profile-college"><input id="profile-college" className={inputClass} defaultValue={currentUser.college} /></Field><Field label="Profession" htmlFor="profile-profession"><input id="profile-profession" required className={inputClass} defaultValue={currentUser.profession} /></Field><Field label="Company" htmlFor="profile-company"><input id="profile-company" className={inputClass} defaultValue={currentUser.company} /></Field><Field label="Annual income" htmlFor="profile-income"><select id="profile-income" className={selectClass} defaultValue={currentUser.income}><option>Not specified</option><option>₹5–10 lakh</option><option>₹10–15 lakh</option><option>₹15–20 lakh</option><option>₹25–35 lakh</option><option>₹35–45 lakh</option><option>₹50 lakh+</option></select></Field></div>
        </FormSection>
        <FormSection title="Location" description="Where you call home right now.">
          <div className="grid gap-5 sm:grid-cols-3"><Field label="Country" htmlFor="profile-country"><select id="profile-country" className={selectClass} defaultValue="India"><option>India</option><option>United Arab Emirates</option><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option></select></Field><Field label="State" htmlFor="profile-state"><input id="profile-state" required className={inputClass} defaultValue={currentUser.state} /></Field><Field label="City" htmlFor="profile-city"><input id="profile-city" required className={inputClass} defaultValue={currentUser.location} /></Field></div>
        </FormSection>
        <FormSection title="Family details" description="The people and values that shaped you.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><Field label="Father’s occupation" htmlFor="father-occupation"><input id="father-occupation" className={inputClass} defaultValue={currentUser.fatherOccupation} /></Field><Field label="Mother’s occupation" htmlFor="mother-occupation"><input id="mother-occupation" className={inputClass} defaultValue={currentUser.motherOccupation} /></Field><Field label="Family type" htmlFor="family-type"><select id="family-type" className={selectClass} defaultValue={currentUser.familyType}><option>Nuclear Family</option><option>Joint Family</option><option>Other</option></select></Field><Field label="Family status" htmlFor="family-status"><select id="family-status" className={selectClass} defaultValue={currentUser.familyStatus}><option>Middle class</option><option>Upper middle class</option><option>Affluent</option></select></Field><Field label="Siblings" htmlFor="profile-siblings"><input id="profile-siblings" className={inputClass} defaultValue={currentUser.siblings} /></Field></div>
        </FormSection>
        <FormSection title="Partner preferences" description="A thoughtful starting point, not a rigid checklist.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><Field label="Preferred age range" htmlFor="partner-age"><input id="partner-age" className={inputClass} defaultValue={currentUser.partnerAge} placeholder="26–32 years" /></Field><Field label="Preferred religion" htmlFor="partner-religion"><select id="partner-religion" className={selectClass} defaultValue="No preference"><option>No preference</option>{religions.map((religion) => <option key={religion}>{religion}</option>)}</select></Field><Field label="Preferred marital status" htmlFor="partner-marital"><select id="partner-marital" className={selectClass} defaultValue="Never Married"><option>Never Married</option><option>Divorced</option><option>Widowed</option><option>No preference</option></select></Field><Field label="Preferred location" htmlFor="partner-location"><input id="partner-location" className={inputClass} defaultValue={currentUser.partnerLocation} /></Field><Field label="Preferred education" htmlFor="partner-education"><input id="partner-education" className={inputClass} defaultValue={currentUser.partnerEducation} /></Field></div>
        </FormSection>
        <FormSection title="Photos & documents" description="Choose how you appear. Identity documents always remain private.">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center"><div className="mx-auto size-36 overflow-hidden rounded-2xl border-2 border-gold/40 bg-cream"><img src={photoPreview ?? currentUserImage.url} alt="Profile preview" width={1152} height={1440} className="size-full object-cover object-top" /></div><label htmlFor="profile-photo" className="outline-button mt-4 h-10 cursor-pointer px-4 text-xs"><Camera className="size-4" /> Change photo</label><input id="profile-photo" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) setPhotoPreview(URL.createObjectURL(file)); }} /></div>
            <div className="rounded-2xl border border-dashed border-gold/50 bg-cream/60 p-5"><FileUp className="size-6 text-gold" /><label htmlFor="additional-photos" className="mt-3 block cursor-pointer text-sm font-bold text-wine-deep">Additional photos <span className="font-normal text-muted-foreground">(optional)</span></label><p className="mt-1 text-xs leading-5 text-muted-foreground">Up to 5 JPG, PNG or WebP images.</p><input id="additional-photos" type="file" accept="image/jpeg,image/png,image/webp" multiple className="mt-4 w-full text-xs file:mr-2 file:rounded-full file:border-0 file:bg-gold-pale file:px-3 file:py-2 file:font-bold file:text-primary" onChange={(event) => setAdditionalCount(event.target.files?.length ?? 0)} />{additionalCount > 0 && <p className="mt-2 text-xs font-semibold text-success">{additionalCount} photo{additionalCount === 1 ? "" : "s"} selected</p>}</div>
            <div className="rounded-2xl border border-dashed border-gold/50 bg-cream/60 p-5"><ShieldCheck className="size-6 text-gold" /><label htmlFor="profile-document" className="mt-3 block cursor-pointer text-sm font-bold text-wine-deep">Identity document <span className="font-normal text-muted-foreground">(optional)</span></label><p className="mt-1 text-xs leading-5 text-muted-foreground">Private verification only. Never publicly displayed.</p><input id="profile-document" type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-4 w-full text-xs file:mr-2 file:rounded-full file:border-0 file:bg-gold-pale file:px-3 file:py-2 file:font-bold file:text-primary" onChange={(event) => setDocumentName(event.target.files?.[0]?.name ?? "")} />{documentName && <p className="mt-2 truncate text-xs font-semibold text-success">{documentName}</p>}</div>
          </div>
        </FormSection>
      </div>
      <aside className="h-fit surface-card p-5 xl:sticky xl:top-28">
        <div className="flex size-11 items-center justify-center rounded-full bg-gold-pale text-primary"><UserRoundCheck className="size-5" /></div><h2 className="mt-4 font-display text-3xl font-semibold text-wine-deep">Your profile is {completion}% complete</h2><div className="mt-4 h-2 overflow-hidden rounded-full bg-cream-deep"><div className="h-full rounded-full bg-gold" style={{ width: `${completion}%` }} /></div><ul className="mt-5 space-y-3 text-xs text-muted-foreground"><li className="flex gap-2"><Check className="size-4 text-success" /> Basic information</li><li className="flex gap-2"><Check className="size-4 text-success" /> Education and career</li><li className="flex gap-2"><Check className="size-4 text-success" /> Location and family</li><li className="flex gap-2"><Check className="size-4 text-success" /> Partner preferences</li><li className="flex gap-2"><Check className="size-4 text-gold" /> Identity document optional</li></ul><button type="submit" className="primary-button mt-6 w-full"><Save className="size-4" /> Save profile</button><p className="mt-3 text-center text-[0.65rem] leading-4 text-muted-foreground">Demo changes stay in this browser.</p>
      </aside>
    </form>
  );
}

import { Bell, KeyRound, Save, ShieldCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field, inputClass } from "@/components/form-controls";

export const Route = createFileRoute("/_dashboard/settings")({
  head: () => ({
    meta: [
      { title: "Account settings — shadiwebsite" },
      { name: "description", content: "Manage your shadiwebsite demo notification, privacy and password preferences." },
      { property: "og:title", content: "shadiwebsite account settings" },
      { property: "og:description", content: "Control your demo preferences and privacy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: () => void; label: string; description: string }) {
  return <div className="flex items-center justify-between gap-5 border-b border-border/70 py-5 last:border-0"><div><h3 className="text-sm font-bold text-foreground">{label}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p></div><button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? "bg-primary" : "bg-cream-deep"}`}><span className={`absolute top-1 size-5 rounded-full bg-card shadow-xs transition-all ${checked ? "left-6" : "left-1"}`} /></button></div>;
}

function SettingsPage() {
  const [preferences, setPreferences] = useState({ matches: true, messages: true, profileViews: false, email: true, visible: true });
  const toggle = (key: keyof typeof preferences) => setPreferences((current) => ({ ...current, [key]: !current[key] }));
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});

  const changePassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const current = String(data.get("currentPassword") ?? "");
    const next = String(data.get("newPassword") ?? "");
    const errors: Record<string, string> = {};
    if (current.length < 8) errors["currentPassword"] = "Enter your current demo password (8+ characters)";
    if (next.length < 8 || !/[A-Z]/.test(next) || !/[0-9]/.test(next)) errors["newPassword"] = "Use 8+ characters with an uppercase letter and number";
    setPasswordErrors(errors);
    if (Object.keys(errors).length === 0) { toast.success("Password fields validated; no live password was changed"); event.currentTarget.reset(); }
  };

  return <div className="mx-auto max-w-4xl space-y-6"><section className="surface-card p-6 sm:p-7"><div className="flex items-center gap-3 border-b border-border pb-5"><Bell className="size-5 text-gold" /><div><h2 className="font-display text-3xl font-semibold text-wine-deep">Notifications & privacy</h2><p className="mt-1 text-xs text-muted-foreground">Choose what you’d like to hear about and who can find you.</p></div></div><div><Toggle checked={preferences.matches} onChange={() => toggle("matches")} label="New match alerts" description="Show alerts when new profiles fit your preferences." /><Toggle checked={preferences.messages} onChange={() => toggle("messages")} label="Message alerts" description="Show an alert when a demo conversation receives attention." /><Toggle checked={preferences.profileViews} onChange={() => toggle("profileViews")} label="Profile view updates" description="Keep track of profile activity in this demo." /><Toggle checked={preferences.email} onChange={() => toggle("email")} label="Email preferences" description="This toggle is illustrative; no emails are sent." /><Toggle checked={preferences.visible} onChange={() => toggle("visible")} label="Visible in search" description="Show your demo profile in the match discovery experience." /></div><button type="button" onClick={() => toast.success("Demo preferences saved in this session")} className="primary-button mt-5"><Save className="size-4" /> Save preferences</button></section><section className="surface-card p-6 sm:p-7"><div className="flex items-center gap-3 border-b border-border pb-5"><KeyRound className="size-5 text-gold" /><div><h2 className="font-display text-3xl font-semibold text-wine-deep">Change password</h2><p className="mt-1 text-xs text-muted-foreground">Validate the signed-in password-change form. No live password changes.</p></div></div><form onSubmit={changePassword} noValidate className="mt-6 grid gap-5 sm:grid-cols-2"><Field label="Current password" htmlFor="current-password" error={passwordErrors["currentPassword"]}><input id="current-password" name="currentPassword" type="password" autoComplete="current-password" className={inputClass} /></Field><Field label="New password" htmlFor="settings-new-password" error={passwordErrors["newPassword"]} hint="8+ characters, uppercase letter and number"><input id="settings-new-password" name="newPassword" type="password" autoComplete="new-password" className={inputClass} /></Field><div className="sm:col-span-2"><button type="submit" className="outline-button">Validate password change</button></div></form></section><section className="rounded-2xl border border-gold/25 bg-gold-pale/60 p-5"><ShieldCheck className="size-5 text-primary" /><p className="mt-3 text-xs leading-6 text-muted-foreground">This is a frontend demo. Account settings and passwords are not sent to a server. For privacy help, contact <a href="mailto:info@ratnamatrimony.com" className="font-bold text-primary">info@ratnamatrimony.com</a>.</p></section></div>;
}

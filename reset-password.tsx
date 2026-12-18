import { CheckCircle2, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { AuthLayout } from "@/components/auth-layout";
import { Field, inputClass } from "@/components/form-controls";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password — shadiwebsite" },
      { name: "description", content: "Set a new demo password for your shadiwebsite account." },
      { property: "og:title", content: "Choose a new shadiwebsite password" },
      { property: "og:description", content: "Complete the demo password recovery journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const [validRecovery, setValidRecovery] = useState<boolean | null>(null);
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [complete, setComplete] = useState(false);

  useEffect(() => { setValidRecovery(new URLSearchParams(window.location.hash.replace(/^#/, "")).get("type") === "recovery"); }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    const confirmation = String(data.get("confirmPassword") ?? "");
    const next: Record<string, string> = {};
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) next["password"] = "Use 8+ characters with an uppercase letter and number";
    if (password !== confirmation) next["confirmPassword"] = "Passwords do not match";
    setErrors(next);
    if (Object.keys(next).length === 0) setComplete(true);
  };

  return (
    <AuthLayout eyebrow="Choose a new password" title="A fresh start for your account." description="Use a strong password you don’t use for another website.">
      <div className="surface-card p-6 sm:p-8">
        {validRecovery === null ? <div className="h-40 animate-pulse rounded-xl bg-cream" aria-label="Checking recovery link" /> : !validRecovery ? <div className="text-center"><ShieldCheck className="mx-auto size-10 text-gold" /><h2 className="mt-4 font-display text-3xl font-semibold text-wine-deep">This recovery link isn’t active</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Start again from the forgot-password screen to open a valid demo recovery link.</p><Link to="/forgot-password" className="primary-button mt-6">Restart recovery</Link></div> : complete ? <div className="text-center" role="status"><CheckCircle2 className="mx-auto size-12 text-success" /><h2 className="mt-4 font-display text-3xl font-semibold text-wine-deep">Your new password is valid</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">No live password was changed in this frontend demo. Return to the demo login to continue.</p><Link to="/login" className="primary-button mt-6 w-full">Return to login</Link></div> : <form onSubmit={submit} noValidate><Field label="New password" htmlFor="new-password" error={errors["password"]} hint="8+ characters, one uppercase letter and one number"><div className="relative"><input id="new-password" name="password" type={show ? "text" : "password"} autoComplete="new-password" className={`${inputClass} pr-12`} /><button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-muted-foreground" aria-label={show ? "Hide new password" : "Show new password"}>{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></Field><div className="mt-5"><Field label="Confirm new password" htmlFor="confirm-new-password" error={errors["confirmPassword"]}><input id="confirm-new-password" name="confirmPassword" type={show ? "text" : "password"} autoComplete="new-password" className={inputClass} /></Field></div><button type="submit" className="primary-button mt-7 w-full">Validate new password</button></form>}
      </div>
    </AuthLayout>
  );
}

import { KeyRound, MailCheck } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthLayout } from "@/components/auth-layout";
import { Field, inputClass } from "@/components/form-controls";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot password — shadiwebsite" },
      { name: "description", content: "Preview the shadiwebsite password recovery journey." },
      { property: "og:title", content: "Reset your shadiwebsite password" },
      { property: "og:description", content: "A simple path back to your account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError("Enter a valid email address"); setSubmitted(false); return; }
    setError("");
    setSubmitted(true);
  };

  return (
    <AuthLayout eyebrow="Password recovery" title="Let’s get you back on track." description="Enter your registered email to preview the password recovery experience.">
      <div className="surface-card p-6 sm:p-8">
        {submitted ? <div className="text-center" role="status"><div className="mx-auto flex size-14 items-center justify-center rounded-full bg-gold-pale text-primary"><MailCheck className="size-6" /></div><h2 className="mt-5 font-display text-3xl font-semibold text-wine-deep">Recovery details validated</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">This is a frontend demo, so no email has been sent. You can continue to the demo reset screen.</p><Link to="/reset-password" hash="type=recovery" className="primary-button mt-6 w-full">Open demo reset screen</Link><Link to="/login" className="mt-5 inline-block text-sm font-bold text-primary">Back to login</Link></div> : <form onSubmit={submit} noValidate><div className="mb-6 flex size-12 items-center justify-center rounded-full bg-gold-pale text-primary"><KeyRound className="size-5" /></div><Field label="Registered email address" htmlFor="recovery-email" error={error}><input id="recovery-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className={inputClass} placeholder="you@example.com" /></Field><button type="submit" className="primary-button mt-6 w-full">Validate recovery email</button><p className="mt-5 text-center text-sm text-muted-foreground">Remembered it? <Link to="/login" className="font-bold text-primary">Back to login</Link></p></form>}
      </div>
    </AuthLayout>
  );
}

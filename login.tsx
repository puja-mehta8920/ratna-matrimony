import { Eye, EyeOff, LogIn } from "lucide-react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";

import { AuthLayout } from "@/components/auth-layout";
import { Field, inputClass } from "@/components/form-controls";
import { useDemo } from "@/lib/demo-context";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Member login — shadiwebsite" },
      { name: "description", content: "Log in to your shadiwebsite dashboard to explore matches, messages and shortlisted profiles." },
      { property: "og:title", content: "Welcome back to shadiwebsite" },
      { property: "og:description", content: "Continue your journey toward a meaningful connection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

const loginSchema = z.object({
  identifier: z.string().trim().min(5, "Enter your email address or mobile number").max(255).refine((value) => /\S+@\S+\.\S+/.test(value) || /^(?:\+91)?[6-9]\d{9}$/.test(value.replace(/\s/g, "")), "Enter a valid email or Indian mobile number"),
  password: z.string().min(8, "Password must contain at least 8 characters"),
});

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { signIn } = useDemo();
  const navigate = useNavigate();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = loginSchema.safeParse({ identifier: data.get("identifier"), password: data.get("password") });
    if (!result.success) {
      const next: Record<string, string> = {};
      result.error.issues.forEach((issue) => { next[String(issue.path[0])] = issue.message; });
      setErrors(next);
      return;
    }
    setErrors({});
    signIn();
    toast.success("Welcome to your demo dashboard, Aarav");
    void navigate({ to: "/dashboard" });
  };

  return (
    <AuthLayout eyebrow="Welcome back" title="Your next hello awaits." description="Log in to revisit your matches, conversations and favourite profiles.">
      <div className="mb-5 rounded-xl bg-gold-pale px-4 py-3 text-xs leading-5 text-primary"><strong>Demo login:</strong> use any valid email or Indian mobile number and any password with 8 or more characters.</div>
      <form onSubmit={submit} noValidate className="surface-card p-6 sm:p-7">
        <Field label="Email or mobile number" htmlFor="identifier" error={errors["identifier"]}><input id="identifier" name="identifier" autoComplete="username" className={inputClass} placeholder="you@example.com" /></Field>
        <div className="mt-5"><Field label="Password" htmlFor="password" error={errors["password"]}><div className="relative"><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" className={`${inputClass} pr-12`} placeholder="Enter your password" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 flex size-7 items-center justify-center text-muted-foreground" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></Field></div>
        <div className="mt-5 flex items-center justify-between gap-4 text-xs"><label className="flex items-center gap-2 text-muted-foreground"><input type="checkbox" name="remember" className="size-4 accent-primary" /> Remember me</label><Link to="/forgot-password" className="font-bold text-primary hover:underline">Forgot password?</Link></div>
        <button type="submit" className="primary-button mt-7 w-full"><LogIn className="size-4" /> Log in to my account</button>
        <p className="mt-6 text-center text-sm text-muted-foreground">New to shadiwebsite? <Link to="/register" className="font-bold text-primary hover:underline">Create your free account</Link></p>
      </form>
    </AuthLayout>
  );
}

import { CheckCircle2, Eye, EyeOff, FileUp, Heart, X } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { AuthLayout } from "@/components/auth-layout";
import { Field, inputClass, selectClass } from "@/components/form-controls";
import { religions } from "@/lib/data";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create your account — shadiwebsite" },
      { name: "description", content: "Create a free shadiwebsite matrimonial profile and begin discovering thoughtful matches." },
      { property: "og:title", content: "Create your shadiwebsite profile" },
      { property: "og:description", content: "Your next chapter can begin with a simple profile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

const registrationSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80, "Name must be under 80 characters"),
  dateOfBirth: z.string().min(1, "Select your date of birth").refine((value) => {
    const birth = new Date(value);
    const today = new Date();
    return !Number.isNaN(birth.getTime()) && today.getFullYear() - birth.getFullYear() >= 18;
  }, "You must be at least 18 years old"),
  gender: z.string().min(1, "Select your gender"),
  mobile: z.string().transform((value) => value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "")).refine((value) => /^[6-9]\d{9}$/.test(value), "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email address").max(255),
  religion: z.string().min(1, "Select your religion"),
  caste: z.string().trim().min(2, "Enter your caste or community").max(80),
  maritalStatus: z.string().min(1, "Select your marital status"),
  password: z.string().min(8, "Use at least 8 characters").regex(/[A-Z]/, "Add at least one uppercase letter").regex(/[0-9]/, "Add at least one number"),
  confirmPassword: z.string(),
  terms: z.literal(true, { error: "Please accept the terms and conditions" }),
}).refine((data) => data.password === data.confirmPassword, { path: ["confirmPassword"], message: "Passwords do not match" });

type Errors = Record<string, string>;

function RegisterPage() {
  const [errors, setErrors] = useState<Errors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fileName, setFileName] = useState("");
  const [success, setSuccess] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = registrationSchema.safeParse({
      fullName: data.get("fullName"), dateOfBirth: data.get("dateOfBirth"), gender: data.get("gender"), mobile: data.get("mobile"), email: data.get("email"), religion: data.get("religion"), caste: data.get("caste"), maritalStatus: data.get("maritalStatus"), password: data.get("password"), confirmPassword: data.get("confirmPassword"), terms: data.get("terms") === "on",
    });
    if (!result.success) {
      const nextErrors: Errors = {};
      result.error.issues.forEach((issue) => { const key = String(issue.path[0] ?? "form"); if (!nextErrors[key]) nextErrors[key] = issue.message; });
      setErrors(nextErrors);
      setSuccess(false);
      return;
    }
    setErrors({});
    setSuccess(true);
  };

  return (
    <AuthLayout eyebrow="Create account" title="Let’s begin with you." description="A few details now, a more personal profile next. Identity verification is always optional." wide>
      {success && <div className="mb-6 flex gap-3 rounded-2xl border border-success/25 bg-success/5 p-4 text-sm text-success" role="status"><CheckCircle2 className="mt-0.5 size-5 shrink-0" /><div><p className="font-bold">Your demo registration is ready.</p><p className="mt-1 text-muted-foreground">No account was created on a server. Continue to the demo login to explore the member experience.</p><Link to="/login" className="mt-2 inline-block font-bold text-primary underline underline-offset-4">Continue to login</Link></div></div>}
      <form onSubmit={submit} noValidate className="surface-card p-5 sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="fullName" error={errors["fullName"]}><input id="fullName" name="fullName" autoComplete="name" className={inputClass} placeholder="Your full name" /></Field>
          <Field label="Date of birth" htmlFor="dateOfBirth" error={errors["dateOfBirth"]}><input id="dateOfBirth" name="dateOfBirth" type="date" max="2008-12-16" className={inputClass} /></Field>
          <Field label="Gender" htmlFor="gender" error={errors["gender"]}><select id="gender" name="gender" className={selectClass} defaultValue=""><option value="" disabled>Select gender</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></Field>
          <Field label="Mobile number" htmlFor="mobile" error={errors["mobile"]} hint="10-digit Indian mobile number"><div className="relative"><span className="absolute left-4 top-3.5 text-sm text-muted-foreground">+91</span><input id="mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel" className={`${inputClass} pl-14`} placeholder="98188 77983" /></div></Field>
          <Field label="Email address" htmlFor="email" error={errors["email"]}><input id="email" name="email" type="email" autoComplete="email" className={inputClass} placeholder="you@example.com" /></Field>
          <Field label="Religion" htmlFor="religion" error={errors["religion"]}><select id="religion" name="religion" className={selectClass} defaultValue=""><option value="" disabled>Select religion</option>{religions.map((religion) => <option key={religion}>{religion}</option>)}</select></Field>
          <Field label="Caste / community" htmlFor="caste" error={errors["caste"]}><input id="caste" name="caste" className={inputClass} placeholder="Your community" /></Field>
          <Field label="Marital status" htmlFor="maritalStatus" error={errors["maritalStatus"]}><select id="maritalStatus" name="maritalStatus" className={selectClass} defaultValue=""><option value="" disabled>Select status</option><option>Never Married</option><option>Divorced</option><option>Widowed</option><option>Awaiting Divorce</option><option>Annulled</option></select></Field>
          <Field label="Password" htmlFor="password" error={errors["password"]} hint="8+ characters, one uppercase letter and one number"><div className="relative"><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" className={`${inputClass} pr-12`} placeholder="Create a password" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 flex size-7 items-center justify-center text-muted-foreground" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></Field>
          <Field label="Confirm password" htmlFor="confirmPassword" error={errors["confirmPassword"]}><div className="relative"><input id="confirmPassword" name="confirmPassword" type={showConfirm ? "text" : "password"} autoComplete="new-password" className={`${inputClass} pr-12`} placeholder="Repeat your password" /><button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-3 flex size-7 items-center justify-center text-muted-foreground" aria-label={showConfirm ? "Hide confirmed password" : "Show confirmed password"}>{showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></Field>
        </div>
        <div className="mt-6 rounded-2xl border border-dashed border-gold/50 bg-cream/70 p-5">
          <div className="flex items-start justify-between gap-4"><div><label htmlFor="identityDocument" className="flex cursor-pointer items-center gap-2 text-sm font-bold text-wine-deep"><FileUp className="size-4 text-gold" /> Identity document <span className="font-normal text-muted-foreground">(optional)</span></label><p className="mt-1.5 text-xs leading-5 text-muted-foreground">PDF, JPG or PNG. Never shown on your public profile.</p></div>{fileName && <button type="button" onClick={() => { setFileName(""); const input = document.getElementById("identityDocument") as HTMLInputElement | null; if (input) input.value = ""; }} className="text-muted-foreground hover:text-primary" aria-label="Remove selected document"><X className="size-4" /></button>}</div>
          <input id="identityDocument" type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-3 w-full text-xs text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:bg-gold-pale file:px-4 file:py-2 file:text-xs file:font-bold file:text-primary" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} />
          {fileName && <p className="mt-2 truncate text-xs font-semibold text-success">Selected: {fileName}</p>}
        </div>
        <div className="mt-6"><label className="flex items-start gap-3 text-xs leading-5 text-muted-foreground"><input type="checkbox" name="terms" className="mt-1 size-4 accent-primary" /><span>I agree to the <Link to="/terms" className="font-bold text-primary underline underline-offset-2">Terms & Conditions</Link> and <Link to="/privacy" className="font-bold text-primary underline underline-offset-2">Privacy Policy</Link>.</span></label>{errors["terms"] && <p className="mt-2 text-xs font-medium text-destructive">{errors["terms"]}</p>}</div>
        <button type="submit" className="primary-button mt-7 w-full"><Heart className="size-4" /> Create my free profile</button>
        <p className="mt-5 text-center text-sm text-muted-foreground">Already have an account? <Link to="/login" className="font-bold text-primary hover:underline">Log in</Link></p>
      </form>
    </AuthLayout>
  );
}

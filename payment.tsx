import { Check, CreditCard, LockKeyhole, ShieldCheck, Smartphone } from "lucide-react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";

import { Field, inputClass } from "@/components/form-controls";
import { plans } from "@/lib/data";
import { useDemo } from "@/lib/demo-context";
import { cn } from "@/lib/utils";

const paymentSearchSchema = z.object({ plan: z.string().optional(), method: z.string().optional() });

export const Route = createFileRoute("/payment")({
  validateSearch: paymentSearchSchema,
  head: () => ({
    meta: [
      { title: "Demo checkout — shadiwebsite" },
      { name: "description", content: "Review your selected shadiwebsite membership and complete the no-charge demo checkout." },
      { property: "og:title", content: "shadiwebsite demo checkout" },
      { property: "og:description", content: "Review your plan and activate the frontend membership demo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PaymentPage,
});

function PaymentPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/payment" });
  const { activatePlan } = useDemo();
  const plan = plans.find((item) => item.id === search.plan) ?? plans[3]!;
  const method = search.method === "upi" ? "upi" : "card";
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setMethod = (value: string) => void navigate({ search: (previous) => ({ ...previous, method: value }) });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Record<string, string> = {};
    if (method === "card") {
      const cardNumber = String(data.get("cardNumber") ?? "").replace(/\s/g, "");
      if (!/^\d{16}$/.test(cardNumber)) next["cardNumber"] = "Use the 16-digit demo card number";
      if (!/^\d{2}\/\d{2}$/.test(String(data.get("expiry") ?? ""))) next["expiry"] = "Use MM/YY format";
      if (!/^\d{3}$/.test(String(data.get("cvv") ?? ""))) next["cvv"] = "Use the 3-digit demo CVV";
      if (String(data.get("cardName") ?? "").trim().length < 2) next["cardName"] = "Enter the demo cardholder name";
    } else if (!/^[\w.-]+@[\w.-]+$/.test(String(data.get("upi") ?? ""))) next["upi"] = "Enter a valid demo UPI ID";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    activatePlan(plan.name);
    toast.success(`${plan.name} demo membership activated`);
    void navigate({ to: "/dashboard" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-9 text-center"><p className="eyebrow">Secure demo checkout</p><h1 className="mt-3 font-display text-5xl font-semibold text-wine-deep">Review your membership</h1><p className="mt-3 text-sm text-muted-foreground">No real payment is collected. Sample details are prefilled for demonstration.</p></div>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <form onSubmit={submit} noValidate className="surface-card p-6 sm:p-8">
          <div className="mb-6 flex gap-2 rounded-xl bg-cream p-1.5"><button type="button" onClick={() => setMethod("card")} className={cn("flex h-11 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-bold transition", method === "card" ? "bg-card text-primary shadow-xs" : "text-muted-foreground")}><CreditCard className="size-4" /> Card</button><button type="button" onClick={() => setMethod("upi")} className={cn("flex h-11 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-bold transition", method === "upi" ? "bg-card text-primary shadow-xs" : "text-muted-foreground")}><Smartphone className="size-4" /> UPI</button></div>
          <div className="mb-6 flex gap-3 rounded-xl border border-gold/30 bg-gold-pale/70 p-4 text-xs leading-5 text-primary"><LockKeyhole className="mt-0.5 size-4 shrink-0" /><p><strong>Demo only.</strong> Do not enter real payment or banking information. These details are validated in your browser and are not sent anywhere.</p></div>
          {method === "card" ? <div className="grid gap-5 sm:grid-cols-2"><Field label="Name on card" htmlFor="cardName" error={errors["cardName"]} className="sm:col-span-2"><input id="cardName" name="cardName" className={inputClass} defaultValue="Aarav Malhotra" autoComplete="off" /></Field><Field label="Demo card number" htmlFor="cardNumber" error={errors["cardNumber"]} className="sm:col-span-2"><input id="cardNumber" name="cardNumber" className={inputClass} defaultValue="4242 4242 4242 4242" inputMode="numeric" autoComplete="off" maxLength={19} /></Field><Field label="Expiry" htmlFor="expiry" error={errors["expiry"]}><input id="expiry" name="expiry" className={inputClass} defaultValue="12/30" autoComplete="off" maxLength={5} /></Field><Field label="CVV" htmlFor="cvv" error={errors["cvv"]}><input id="cvv" name="cvv" type="password" className={inputClass} defaultValue="123" inputMode="numeric" autoComplete="off" maxLength={3} /></Field></div> : <Field label="Demo UPI ID" htmlFor="upi" error={errors["upi"]} hint="Use the sample value; no collect request will be sent."><input id="upi" name="upi" className={inputClass} defaultValue="demo@shadiwebsite" autoComplete="off" /></Field>}
          <button type="submit" className="primary-button mt-7 w-full">Activate {plan.name} demo · ₹{plan.price.toLocaleString("en-IN")}</button>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 text-success" /> No charge · No renewal · No payment data stored</p>
        </form>
        <aside className="h-fit rounded-2xl bg-wine-deep p-7 text-cream shadow-lift">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">Order summary</p><h2 className="mt-4 font-display text-4xl font-semibold">{plan.name}</h2><p className="mt-1 text-sm text-cream/60">{plan.duration} membership</p>
          <ul className="mt-6 space-y-3">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-xs leading-5 text-cream/75"><Check className="mt-0.5 size-4 shrink-0 text-gold-light" />{feature}</li>)}</ul>
          <div className="my-6 h-px bg-cream/15" /><div className="flex justify-between text-sm text-cream/65"><span>Original price</span><span className="line-through">₹{plan.originalPrice.toLocaleString("en-IN")}</span></div><div className="mt-3 flex justify-between text-sm text-gold-light"><span>Demo discount</span><span>{plan.discount}</span></div><div className="mt-5 flex items-end justify-between"><span className="font-semibold">Total demo price</span><span className="font-display text-4xl font-semibold">₹{plan.price.toLocaleString("en-IN")}</span></div><p className="mt-2 text-right text-xs text-cream/50">₹{plan.monthly} equivalent per month</p><Link to="/membership" className="mt-6 block text-center text-xs font-bold text-gold-light hover:underline">Choose a different plan</Link>
        </aside>
      </div>
    </div>
  );
}

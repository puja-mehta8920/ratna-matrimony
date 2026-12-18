import { ArrowUpRight, Mail, MapPin, MessageCircleQuestion, Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact us — shadiwebsite" },
      { name: "description", content: "Reach shadiwebsite customer support by phone or email, or visit our New Delhi office." },
      { property: "og:title", content: "Contact shadiwebsite" },
      { property: "og:description", content: "We’re here to help with your matrimonial journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="A real person is only a call or email away." description="Whether you have a question about your profile, membership or how things work, reach our customer support team directly." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <a href="tel:+919818877983" className="group surface-card p-7 transition hover:-translate-y-1 hover:shadow-lift"><div className="flex size-12 items-center justify-center rounded-full bg-gold-pale text-primary"><Phone className="size-5" /></div><h2 className="mt-5 font-display text-3xl font-semibold text-wine-deep">Call us</h2><p className="mt-2 text-sm text-muted-foreground">Speak with customer support</p><p className="mt-5 flex items-center justify-between font-semibold text-primary">+91 98188 77983 <ArrowUpRight className="size-4 transition group-hover:translate-x-1" /></p></a>
          <a href="mailto:info@ratnamatrimony.com" className="group surface-card p-7 transition hover:-translate-y-1 hover:shadow-lift"><div className="flex size-12 items-center justify-center rounded-full bg-gold-pale text-primary"><Mail className="size-5" /></div><h2 className="mt-5 font-display text-3xl font-semibold text-wine-deep">Email us</h2><p className="mt-2 text-sm text-muted-foreground">Write to our support inbox</p><p className="mt-5 flex items-center justify-between gap-2 break-all text-sm font-semibold text-primary">info@ratnamatrimony.com <ArrowUpRight className="size-4 shrink-0 transition group-hover:translate-x-1" /></p></a>
          <div className="surface-card p-7"><div className="flex size-12 items-center justify-center rounded-full bg-gold-pale text-primary"><MapPin className="size-5" /></div><h2 className="mt-5 font-display text-3xl font-semibold text-wine-deep">Visit us</h2><p className="mt-2 text-sm text-muted-foreground">Our New Delhi office</p><p className="mt-5 text-sm font-semibold leading-6 text-primary">Plot no 1, Ring Road,<br />New Delhi – 110024</p></div>
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div><MessageCircleQuestion className="size-8 text-gold" /><h2 className="mt-4 font-display text-4xl font-semibold text-wine-deep">A few quick answers</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">You may find what you need right here. For anything else, use the phone or email above.</p></div>
          <div className="space-y-3">
            {[
              ["Is identity verification mandatory?", "No. Uploading an identity document is optional and never required to complete your matrimonial profile."],
              ["Who can see my identity document?", "Identity documents are never shown on public or member profile pages. They are separate from your visible profile information."],
              ["How many profiles can a free member view?", "In this frontend demo, a free member can open two unique profiles. Upgrading removes that viewing limit."],
              ["Does this website process real payments?", "Not yet. The membership and payment screens are frontend demonstrations and do not collect or charge real payment details."],
            ].map(([question, answer]) => <details key={question} className="group rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer list-none font-semibold text-wine-deep">{question}<span className="float-right text-gold transition group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}

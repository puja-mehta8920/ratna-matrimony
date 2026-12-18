import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and conditions — shadiwebsite" },
      { name: "description", content: "Read the terms and conditions for using the shadiwebsite matrimonial frontend demonstration." },
      { property: "og:title", content: "shadiwebsite terms and conditions" },
      { property: "og:description", content: "The terms for using this matrimonial website demonstration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

const sections = [
  ["1. About this demonstration", "shadiwebsite is currently a frontend demonstration. Profiles, success stories, membership activation, messages and payments are illustrative. No real matchmaking, payment processing or account service is provided."],
  ["2. Eligibility and respectful use", "A live matrimonial service is intended only for adults legally eligible to marry. Members must provide truthful information, respect other members and avoid harassment, impersonation, discrimination, fraud or misuse of personal information."],
  ["3. Profiles and content", "Members are responsible for the accuracy and appropriateness of the information and photographs they provide. Identity documents are optional, private and must not be included in public photographs or profile descriptions."],
  ["4. Membership and payments", "Prices and features shown here are editable samples in Indian rupees. The checkout is a local demo and must not be used with real card, UPI or banking information. Production payments, renewals, refunds and cancellations require separate confirmed terms before launch."],
  ["5. Profile viewing and contact access", "The two-profile free-view rule demonstrates the intended journey only. A production service must enforce viewing limits, membership access and contact privacy securely on the server, not solely in the browser."],
  ["6. Availability and changes", "Demo functionality may change during design review. A future production service should publish any applicable service availability, plan renewal, cancellation, refund and account termination terms before accepting members."],
  ["7. Contact", "Questions about these terms can be sent to info@ratnamatrimony.com. You can also call +91 98188 77983 or write to Plot no 1, Ring Road, New Delhi – 110024."],
];

function TermsPage() {
  return <><PageHero eyebrow="Website terms" title="Terms and conditions" description="The ground rules for using this frontend demonstration and the expectations for a respectful matrimonial community." /><article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8"><p className="mb-10 text-xs font-semibold text-muted-foreground">Last updated: 16 December 2026</p><div className="space-y-9">{sections.map(([title, body]) => <section key={title}><h2 className="font-display text-3xl font-semibold text-wine-deep">{title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p></section>)}</div></article></>;
}

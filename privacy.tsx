import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — shadiwebsite" },
      { name: "description", content: "Read how shadiwebsite approaches profile information, privacy, documents and member controls." },
      { property: "og:title", content: "shadiwebsite privacy policy" },
      { property: "og:description", content: "Clear information about your profile and privacy choices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  ["1. Information you provide", "Registration and profile information may include your name, contact information, age, gender, community, education, profession, location, family details, preferences and photographs. This frontend demonstration stores demo interactions in your browser only; it does not send them to a backend service."],
  ["2. How profile information is used", "In a live matrimonial service, profile information helps present relevant matches, support search filters and allow members to communicate. The current demonstration uses illustrative profiles and does not match or contact real people."],
  ["3. Identity documents", "Identity document upload is optional. Documents must never be displayed on public profiles or shared with other members. A future backend implementation should restrict document access to authorised verification workflows."],
  ["4. Contact details", "Contact details are shown as locked in the free demo. A production service should enforce all contact-access rules on the server as well as in the interface, using the permissions attached to a member’s plan."],
  ["5. Your choices", "You should be able to review and edit profile information, control notification preferences and request account or data deletion. The current settings page demonstrates notification controls without changing a live account."],
  ["6. Data security and retention", "A production service should use appropriate technical and organisational safeguards, retain information only for legitimate purposes and provide a clear process for privacy requests. No real identity documents or payment details should be entered into this demo."],
  ["7. Contact", "For privacy questions, contact info@ratnamatrimony.com or call +91 98188 77983. Our postal address is Plot no 1, Ring Road, New Delhi – 110024."],
];

function PrivacyPage() {
  return <><PageHero eyebrow="Your information" title="Privacy policy" description="A clear overview of the information used in this frontend demonstration and the privacy principles expected of the complete service." /><article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8"><p className="mb-10 text-xs font-semibold text-muted-foreground">Last updated: 16 December 2026</p><div className="space-y-9">{sections.map(([title, body]) => <section key={title}><h2 className="font-display text-3xl font-semibold text-wine-deep">{title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p></section>)}</div></article></>;
}

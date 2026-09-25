import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/aqua/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — AQUA" },
      { name: "description", content: "The terms covering AQUA orders, station activation deposits, mobile-money payments, delivery obligations, refunds and acceptable use." },
      { property: "og:title", content: "AQUA Terms of Service" },
      { property: "og:description", content: "Order, payment, delivery and station obligations on the AQUA marketplace." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

const SECTIONS = [
  { h: "1. About AQUA", p: "AQUA is a marketplace. We connect you with independent, licensed water stations. The station you order from is the seller of record and is responsible for the water it supplies." },
  { h: "2. Orders", p: "An order is confirmed once the station accepts it. Prices are shown in Kenyan Shillings and include VAT where applicable. Delivery fees are shown before you pay." },
  { h: "3. Payments", p: "Payment is made directly to the station's M-Pesa or Airtel Money number. Submitting a transaction reference confirms you have paid; false references may lead to account suspension." },
  { h: "4. Delivery and pickup", p: "Delivery windows are estimates given in good faith. For pickup orders, bring your verification code to the station within your chosen slot." },
  { h: "5. Cancellations and refunds", p: "You may cancel free of charge before the station accepts the order. If water is not delivered or fails quality standards, the station must redeliver or refund within 7 days." },
  { h: "6. Station obligations", p: "Stations pay a KES 250 activation deposit, must hold valid licences, maintain the four-stage purification standard, and keep listed stock and hours accurate." },
  { h: "7. Reviews", p: "Reviews must reflect a genuine order. We remove abusive, false or incentivised reviews." },
  { h: "8. Acceptable use", p: "Do not misuse the platform: no fraudulent orders, no scraping, no attempts to bypass station payment flows." },
  { h: "9. Liability", p: "AQUA's liability for any order is limited to the amount you paid for it. Nothing here limits rights you have under Kenyan consumer law." },
  { h: "10. Changes", p: "We may update these terms; material changes will be announced in the app at least 14 days before they take effect." },
];

function Terms() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Terms of Service" subtitle="Last updated 19 September 2026" />
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {SECTIONS.map((s) => (
          <section key={s.h} className="mb-8">
            <h2 className="font-display text-xl font-bold text-deep">{s.h}</h2>
            <p className="mt-2 text-muted-foreground">{s.p}</p>
          </section>
        ))}
        <p className="rounded-3xl bg-secondary p-5 text-sm text-muted-foreground">
          Need clarification? Email legal@aqua.co.ke.
        </p>
      </article>
    </PageShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/aqua/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — AQUA" },
      { name: "description", content: "How AQUA collects, uses and protects your personal data, delivery addresses and payment references under Kenya's Data Protection Act." },
      { property: "og:title", content: "AQUA Privacy Policy" },
      { property: "og:description", content: "What data AQUA collects, why, and how you stay in control of it." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

const SECTIONS = [
  { h: "What we collect", p: "Your name, phone number, email, delivery addresses, order history and the payment reference codes you submit. We never store full card numbers or mobile-money PINs." },
  { h: "Why we collect it", p: "To route your order to the nearest station, let that station deliver it, verify payment, and show you an accurate order history. Contact details are also used for delivery updates and refill reminders you opt into." },
  { h: "Who we share it with", p: "Only the station fulfilling your order sees your delivery address and phone number, and only for as long as the order is active. We do not sell personal data." },
  { h: "How long we keep it", p: "Order records are kept for seven years for accounting purposes. You can delete saved addresses and payment references at any time from your dashboard." },
  { h: "Your rights", p: "Under the Kenya Data Protection Act, 2019 you may request a copy of your data, correct it, or ask us to erase it. Email privacy@aqua.co.ke and we will respond within 30 days." },
  { h: "Cookies", p: "We store your cart and session locally in your browser so you don't lose an order. We use no third-party advertising trackers." },
  { h: "Security", p: "Traffic is encrypted in transit, access to station and customer data is role-restricted, and payment references are verified rather than stored as credentials." },
];

function Privacy() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated 19 September 2026" />
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {SECTIONS.map((s) => (
          <section key={s.h} className="mb-8">
            <h2 className="font-display text-xl font-bold text-deep">{s.h}</h2>
            <p className="mt-2 text-muted-foreground">{s.p}</p>
          </section>
        ))}
        <p className="rounded-3xl bg-secondary p-5 text-sm text-muted-foreground">
          Questions about this policy? Write to privacy@aqua.co.ke or call +254 700 000 250.
        </p>
      </article>
    </PageShell>
  );
}

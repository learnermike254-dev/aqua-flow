import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/aqua/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Delivery, water quality, payment & refunds | AQUA" },
      { name: "description", content: "Answers to common AQUA questions: delivery times and fees in Nairobi, water quality standards, M-Pesa payment, refill swaps and refunds." },
      { property: "og:title", content: "AQUA Frequently Asked Questions" },
      { property: "og:description", content: "Delivery, water quality, M-Pesa payment and refund answers for AQUA customers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

const GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Delivery",
    items: [
      { q: "How fast is delivery?", a: "Most Nairobi drop-points are served within 45–90 minutes during station hours (7am–8pm). Orders placed after 7:30pm are delivered first thing the next morning." },
      { q: "How is the delivery fee calculated?", a: "KES 150 covers the first item, then KES 20 for each additional item. Station pickup is always free." },
      { q: "Which areas do you cover?", a: "Westlands, Kilimani, Karen, Ruaka, Thika Town and Nyali today, with new drop-points added as stations join." },
      { q: "Can I schedule a delivery?", a: "Yes — pick a morning, afternoon or evening slot at checkout, or set a refill reminder in your dashboard." },
    ],
  },
  {
    title: "Water quality",
    items: [
      { q: "How is the water purified?", a: "Every station runs sediment and carbon pre-filtration, reverse osmosis, UV sterilisation, then controlled remineralisation before sealing." },
      { q: "Is the water tested?", a: "Stations submit lab results on joining and are re-tested periodically. Each batch carries a traceable ID printed on the seal." },
      { q: "How should I store it?", a: "Keep jugs cool and out of direct sunlight. Sealed bottles keep for 12 months; opened jugs are best used within 7 days." },
    ],
  },
  {
    title: "Payment",
    items: [
      { q: "Which payment methods work?", a: "M-Pesa is the default, with Airtel Money, card and bank transfer also supported. Payment goes directly to the station serving you." },
      { q: "Why do you ask for a transaction code?", a: "Pasting the M-Pesa or Airtel confirmation code lets the station verify your payment instantly and start filling your order." },
      { q: "Do you store my card details?", a: "No card numbers are stored on AQUA. Saved payment methods only keep a masked reference." },
    ],
  },
  {
    title: "Refunds & refills",
    items: [
      { q: "What if my order never arrives?", a: "Report it from the order page within 24 hours and the station must redeliver or refund in full." },
      { q: "How do jug swaps work?", a: "Choose “Refill Only” and hand over your clean empty jug on delivery. Choose “New Bottle + Water” if you need a jug too." },
      { q: "Can I cancel an order?", a: "Yes, any time before the station marks it as accepted. After that, contact the station directly through the order page." },
    ],
  },
];

function Faq() {
  return (
    <PageShell>
      <PageHero eyebrow="Help" title="Frequently asked questions" subtitle="Everything about delivery, quality, payment and refunds — in plain English." />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        {GROUPS.map((g) => (
          <section key={g.title} className="mb-10">
            <h2 className="font-display text-2xl font-black text-deep">{g.title}</h2>
            <Accordion type="single" collapsible className="mt-3 rounded-3xl border border-white/60 bg-white/70 px-5">
              {g.items.map((it) => (
                <AccordionItem key={it.q} value={it.q}>
                  <AccordionTrigger className="text-left font-semibold text-deep">{it.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{it.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}

        <div className="rounded-3xl gradient-ocean p-8 text-center text-white">
          <h2 className="font-display text-2xl font-black">Still stuck?</h2>
          <p className="mt-1 text-white/75">Our support team replies within one business day.</p>
          <Button asChild className="mt-4 rounded-full bg-white text-deep hover:bg-white/90"><Link to="/support">Contact support</Link></Button>
        </div>
      </div>
    </PageShell>
  );
}

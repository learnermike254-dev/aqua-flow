import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/aqua/PageShell";
import { Button } from "@/components/ui/button";
import { Droplet, ShieldCheck, Beaker, Sun, Star, Award, Users } from "lucide-react";
import purityImg from "@/assets/aqua-purity.jpg";
import deliveryImg from "@/assets/aqua-delivery.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AQUA — Our purification process & promise" },
      { name: "description", content: "AQUA connects verified Kenyan water stations with homes and offices. Learn our multi-stage purification standards, certifications and the team behind the platform." },
      { property: "og:title", content: "About AQUA — Pure water, trusted stations" },
      { property: "og:description", content: "Our purification standards, certifications and the people keeping Nairobi hydrated." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const STEPS = [
  { icon: Beaker, title: "Sediment & carbon", desc: "Silt, chlorine and odours are stripped out in two pre-filter stages." },
  { icon: Droplet, title: "Reverse osmosis", desc: "A 0.0001-micron membrane removes dissolved salts and heavy metals." },
  { icon: Sun, title: "UV sterilisation", desc: "High-intensity UV neutralises bacteria and viruses without chemicals." },
  { icon: ShieldCheck, title: "Mineralise & seal", desc: "Balanced minerals added back, then sealed with a traceable batch ID." },
];

const CERTS = ["KEBS Standardisation Mark", "NEMA Compliance", "Water Resources Authority Permit", "ISO 22000 Food Safety"];

const TESTIMONIALS = [
  { name: "Wanjiku M.", role: "Kilimani · Home", quote: "Two 20L jugs every Friday without fail. The delivery guy even swaps the empties.", rating: 5 },
  { name: "Brian O.", role: "Westlands · Office manager", quote: "We cut our water spend by a third and nobody has to queue at the station anymore.", rating: 5 },
  { name: "Salma Y.", role: "Nyali · Station owner", quote: "AQUA brought me orders I would never have reached on foot. Payments land instantly.", rating: 4 },
];

const TEAM = [
  { name: "Michael Learner", role: "Founder & CEO" },
  { name: "Grace Njeri", role: "Head of Station Network" },
  { name: "Daniel Kiprop", role: "Logistics Lead" },
  { name: "Aisha Hassan", role: "Quality & Compliance" },
];

function About() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our story"
        title="Water is life — and it should be easy"
        subtitle="AQUA connects verified purification stations across Kenya with the homes and offices that depend on them, so clean water is never more than a few taps away."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-black text-deep">Our mission</h2>
            <p className="mt-4 text-muted-foreground">
              Millions of Kenyan households still buy drinking water from whoever happens to pass by. We believe purity should be
              provable, pricing should be transparent, and delivery should be dependable. AQUA gives every licensed station a
              storefront, a payment trail and a rating — and gives every customer proof of what they are drinking.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[{ n: "38", l: "Stations" }, { n: "12k+", l: "Deliveries" }, { n: "4.8★", l: "Avg rating" }].map((s) => (
                <div key={s.l} className="rounded-2xl bg-secondary p-4 text-center">
                  <div className="font-display text-2xl font-black text-deep">{s.n}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <img src={purityImg} alt="Purified AQUA water being bottled at a station" loading="lazy" className="w-full rounded-3xl border border-white/60 object-cover shadow-xl" />
        </div>
      </section>

      <section className="bg-white/60 px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-black text-deep">Our purification process</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">Every station on AQUA must pass the same four-stage standard before it can accept orders.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded-3xl border border-white/60 bg-white p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl gradient-ocean text-white shadow-lg"><s.icon className="h-5 w-5" /></div>
                <div className="mt-4 text-xs font-bold uppercase tracking-widest text-azure">Stage {i + 1}</div>
                <h3 className="font-display text-lg font-bold text-deep">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-black text-deep">Certifications & partners</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {CERTS.map((c) => (
            <span key={c} className="inline-flex items-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-deep">
              <Award className="h-4 w-4 text-azure" /> {c}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-white/60 px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-black text-deep">What people say</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-3xl border border-white/60 bg-white p-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
                  ))}
                </div>
                <blockquote className="mt-3 text-sm text-muted-foreground">“{t.quote}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full gradient-ocean text-sm font-bold text-white">{t.name[0]}</div>
                  <div>
                    <div className="text-sm font-bold text-deep">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-black text-deep">The team</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <div key={m.name} className="rounded-3xl border border-white/60 bg-white/70 p-6">
              <Users className="h-5 w-5 text-azure" />
              <div className="mt-3 font-display font-bold text-deep">{m.name}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 overflow-hidden rounded-3xl gradient-ocean p-10 text-center text-white sm:flex-row sm:text-left">
          <img src={deliveryImg} alt="AQUA delivery rider with water jugs" loading="lazy" className="h-28 w-40 rounded-2xl object-cover" />
          <div className="flex-1">
            <h2 className="font-display text-2xl font-black">Ready for water you can trust?</h2>
            <p className="text-white/75">Order in minutes, or bring your station onto the network.</p>
          </div>
          <div className="flex gap-3">
            <Button asChild className="rounded-full bg-white text-deep hover:bg-white/90"><Link to="/browse">Order now</Link></Button>
            <Button asChild variant="outline" className="rounded-full border-white/40 bg-transparent text-white hover:bg-white/10"><Link to="/seller">Join as seller</Link></Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

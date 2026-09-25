import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/aqua/PageShell";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageCircle, Loader2, Phone, Mail, BookOpen, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Customer Support — AQUA" },
      { name: "description", content: "Reach AQUA support about an order issue, water quality complaint or delivery problem. Live chat, phone, email and help guides." },
      { property: "og:title", content: "AQUA Customer Support" },
      { property: "og:description", content: "Order issues, quality complaints and delivery problems — we reply within one business day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Support,
});

const SUBJECTS = ["Order Issue", "Quality Complaint", "Delivery Problem", "Becoming a Seller", "General Inquiry"];

const QUICK_FAQ = [
  { q: "Where is my order?", a: "Open Track Order from the menu — the timeline shows exactly which stage your station has reached." },
  { q: "My water tastes off", a: "Stop drinking it, report a Quality Complaint below with the batch ID on the seal, and we will arrange a replacement." },
  { q: "How do I become a seller?", a: "Open the Seller Hub, complete station onboarding, and pay the KES 250 activation deposit to unlock your dashboard." },
];

function Support() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [sending, setSending] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const errors = {
    name: name.trim().length < 2 ? "Enter your full name" : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address",
    message: message.trim().length < 10 ? "Tell us a little more (10+ characters)" : "",
  };
  const valid = !errors.name && !errors.email && !errors.message;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!valid) return toast.error("Please fix the highlighted fields");
    setSending(true);
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    toast.success("Message sent", { description: "We'll reply within one business day." });
    setName(""); setEmail(""); setMessage(""); setTouched({});
  };

  const field = (key: keyof typeof errors) =>
    `mt-1 h-11 w-full rounded-xl border bg-white px-3 text-sm outline-none transition focus:ring-2 focus:ring-azure/40 ${
      touched[key] && errors[key] ? "border-destructive" : "border-input"
    }`;

  return (
    <PageShell>
      <PageHero eyebrow="Support" title="We're here to help" subtitle="Tell us what went wrong and we'll make it right — usually within a few hours." />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <form onSubmit={submit} noValidate className="rounded-3xl border border-white/60 bg-white/70 p-6 backdrop-blur-md">
          <h2 className="font-display text-2xl font-black text-deep">Send us a message</h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="s-name" className="text-sm font-semibold text-deep">Full name</label>
              <input id="s-name" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, name: true }))} className={field("name")} />
              {touched.name && errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="s-email" className="text-sm font-semibold text-deep">Email</label>
              <input id="s-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, email: true }))} className={field("email")} />
              {touched.email && errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="s-subject" className="text-sm font-semibold text-deep">Subject</label>
            <select id="s-subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm">
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="mt-4">
            <label htmlFor="s-msg" className="text-sm font-semibold text-deep">Message</label>
            <textarea
              id="s-msg" rows={5} value={message}
              onChange={(e) => setMessage(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, message: true }))}
              className={`mt-1 w-full rounded-xl border bg-white p-3 text-sm outline-none transition focus:ring-2 focus:ring-azure/40 ${touched.message && errors.message ? "border-destructive" : "border-input"}`}
            />
            {touched.message && errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>

          <Button type="submit" disabled={sending} className="mt-5 h-12 w-full rounded-full bg-deep text-white transition hover:scale-[1.01] hover:bg-deep/90">
            {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Submit request"}
          </Button>
        </form>

        <div className="space-y-4">
          <div className="rounded-3xl border border-white/60 bg-white/70 p-6">
            <h2 className="font-display text-xl font-bold text-deep">Other ways to reach us</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-azure" /> +254 700 000 250 · Mon–Sat 7am–8pm</li>
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-azure" /> support@aqua.co.ke</li>
              <li className="flex items-center gap-3"><BookOpen className="h-4 w-4 text-azure" /> <Link to="/faq" className="underline hover:text-azure">Full FAQ & help centre</Link></li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/60 bg-white/70 p-6">
            <h2 className="font-display text-xl font-bold text-deep">Quick answers</h2>
            <Accordion type="single" collapsible className="mt-2">
              {QUICK_FAQ.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-sm font-semibold text-deep">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      {/* Live chat widget */}
      <div className="fixed bottom-5 right-5 z-50">
        {chatOpen && (
          <div className="mb-3 w-72 rounded-3xl border border-white/60 bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-deep">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Support is online
              </div>
              <button onClick={() => setChatOpen(false)} aria-label="Close chat"><X className="h-4 w-4 text-muted-foreground" /></button>
            </div>
            <p className="mt-3 rounded-2xl bg-secondary p-3 text-xs text-muted-foreground">
              Hi! Tell us your order number and we'll check on it right away.
            </p>
            <div className="mt-3 flex gap-2">
              <input placeholder="Type a message…" className="h-10 flex-1 rounded-full border border-input px-3 text-xs outline-none" />
              <Button size="sm" className="rounded-full bg-deep text-white" onClick={() => toast("Message sent to support")}>Send</Button>
            </div>
          </div>
        )}
        <button
          onClick={() => setChatOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full gradient-ocean px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" /> Live chat
        </button>
      </div>
    </PageShell>
  );
}

import { Smartphone, KeyRound, ShieldCheck } from "lucide-react";

export function PaymentBanner({ onOpen }: { onOpen: () => void }) {
  return (
    <section id="payment" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] gradient-ocean p-10 text-white">
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-azure/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">Payments</div>
            <h2 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">Pay directly with M-Pesa or Airtel Money.</h2>
            <p className="mt-3 max-w-md text-white/80">Each order goes straight to your chosen AQUA station vendor's payment number. Paste your transaction reference to verify — no middleman, no waiting.</p>
            <button onClick={onOpen} className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-deep hover:bg-white/90">
              <Smartphone className="h-4 w-4" /> Open Mobile Money Checkout
            </button>
          </div>
          <div className="grid gap-3">
            {[
              { icon: Smartphone, t: "Direct Vendor Payment", d: "Send to your station's M-Pesa or Airtel number." },
              { icon: KeyRound, t: "Reference Verification", d: "Paste your code (e.g. SKI7GH2X9K or AMX981273)." },
              { icon: ShieldCheck, t: "Live Status", d: "Awaiting → Submitted → Verified." },
            ].map((s) => (
              <div key={s.t} className="flex items-start gap-3 rounded-2xl glass-dark p-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15">
                  <s.icon className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-semibold">{s.t}</div>
                  <div className="text-sm text-white/70">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

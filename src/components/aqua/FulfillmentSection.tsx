import { useStore } from "@/lib/store";
import { MapPin, Store, Clock, Navigation } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const SLOTS = ["Today · 2–4pm", "Today · 4–6pm", "Tomorrow · 9–11am", "Tomorrow · 2–4pm"];

export function FulfillmentSection() {
  const { fulfillment, setFulfillment, address, setAddress, dropoffNotes, setDropoffNotes, pickupSlot, setPickupSlot } = useStore();

  return (
    <section id="fulfillment" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/60 shadow-xl backdrop-blur-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Toggle & details */}
          <div className="p-8 lg:p-10">
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">Fulfillment</div>
            <h2 className="mt-2 font-display text-3xl font-black text-deep sm:text-4xl">How would you like it?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Toggle between free station pickup or scheduled home/office delivery.</p>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-full bg-secondary p-1">
              <button
                onClick={() => setFulfillment("pickup")}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${fulfillment === "pickup" ? "bg-deep text-white shadow" : "text-foreground"}`}
              ><Store className="h-4 w-4" /> Station Pickup</button>
              <button
                onClick={() => setFulfillment("delivery")}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${fulfillment === "delivery" ? "bg-deep text-white shadow" : "text-foreground"}`}
              ><Navigation className="h-4 w-4" /> Home / Office</button>
            </div>

            {fulfillment === "pickup" ? (
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-border bg-white/70 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-azure" />
                  <div>
                    <div className="font-semibold text-deep">AQUA HQ Station</div>
                    <div className="text-sm text-muted-foreground">Waiyaki Way, Westlands · Nairobi</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-border bg-white/70 p-4">
                  <Clock className="mt-0.5 h-5 w-5 text-azure" />
                  <div className="text-sm">
                    <div className="font-semibold text-deep">Operating Hours</div>
                    <div className="text-muted-foreground">Mon–Sat · 7:00am – 8:00pm · Free pickup</div>
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm font-semibold text-deep">Pick a time slot</div>
                  <div className="grid grid-cols-2 gap-2">
                    {SLOTS.map((s) => (
                      <button key={s} onClick={() => setPickupSlot(s)}
                        className={`rounded-xl border px-3 py-2 text-sm transition ${pickupSlot === s ? "border-deep bg-deep text-white" : "border-border bg-white/70 hover:border-azure"}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                <label className="text-sm font-semibold text-deep">Delivery address</label>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Building, street, area"
                  className="w-full rounded-xl border border-input bg-white/80 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
                <label className="text-sm font-semibold text-deep">Drop-off instructions</label>
                <Textarea
                  value={dropoffNotes}
                  onChange={(e) => setDropoffNotes(e.target.value)}
                  placeholder="Gate code, floor, contact person…"
                  className="min-h-24 rounded-xl bg-white/80"
                />
                <div className="rounded-xl bg-secondary p-3 text-xs text-muted-foreground">
                  Dynamic fee: <span className="font-bold text-deep">Ksh 150 base + Ksh 20 per extra item</span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive map mock */}
          <div className="relative min-h-[380px] gradient-ocean p-8 text-white lg:p-10">
            <div className="absolute inset-0 opacity-40" style={{
              backgroundImage: "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35) 1px, transparent 1px), radial-gradient(circle at 60% 70%, rgba(255,255,255,0.25) 1px, transparent 1px)",
              backgroundSize: "40px 40px, 60px 60px",
            }} />
            {/* map grid */}
            <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 400" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0 L0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid)" />
              <path d="M0,220 Q100,180 200,240 T400,200" stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" />
              <path d="M60,0 L60,400" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
              <path d="M280,0 L280,400" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
            </svg>
            {/* HQ pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <span className="absolute inset-0 -m-3 animate-ping rounded-full bg-white/40" />
                <div className="relative grid h-12 w-12 place-items-center rounded-full bg-white text-deep shadow-2xl">
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-deep">
                  AQUA HQ
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="text-xs uppercase tracking-widest text-white/70">Live Zone</div>
              <div className="mt-1 font-display text-2xl font-black">Serving Nairobi, Kiambu & Mombasa</div>
              <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm">
                {[
                  { k: "Avg delivery", v: "38 min" },
                  { k: "Fleet online", v: "12 riders" },
                ].map((s) => (
                  <div key={s.k} className="rounded-2xl bg-white/10 p-3 backdrop-blur">
                    <div className="text-lg font-black">{s.v}</div>
                    <div className="text-[10px] uppercase tracking-widest text-white/60">{s.k}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

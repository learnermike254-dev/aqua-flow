import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { MapPin, Star, Truck, ShieldCheck } from "lucide-react";

export function DropPointSelector({ compact = false }: { compact?: boolean }) {
  const { dropPoints, selectedDropPointId, setSelectedDropPointId, stations, selectedStationId, setSelectedStationId } = useStore();

  const filtered = useMemo(
    () => stations.filter((s) => s.activated && (!selectedDropPointId || s.dropPointIds.includes(selectedDropPointId))),
    [stations, selectedDropPointId]
  );

  return (
    <section id="droppoint" className={`relative mx-auto max-w-7xl px-4 ${compact ? "py-8" : "py-16"} sm:px-6`}>
      <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 shadow-xl backdrop-blur-xl">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          <div className="lg:col-span-2 p-8">
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">Step 1 · Location</div>
            <h2 className="mt-2 font-display text-3xl font-black text-deep">Select your drop-point</h2>
            <p className="mt-2 text-sm text-muted-foreground">Nearest AQUA Station Vendors will auto-appear for your zone.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {dropPoints.map((dp) => {
                const active = selectedDropPointId === dp.id;
                return (
                  <button
                    key={dp.id}
                    onClick={() => { setSelectedDropPointId(dp.id); setSelectedStationId(""); }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition ${active ? "border-deep bg-deep text-white shadow" : "border-border bg-white/80 text-foreground hover:border-azure"}`}
                  >
                    <MapPin className="h-3.5 w-3.5" /> {dp.name}
                    <span className={`ml-1 text-[10px] font-normal ${active ? "text-white/70" : "text-muted-foreground"}`}>· {dp.zone}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-3 border-t border-border bg-white/60 p-8 lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">Step 2 · Vendor</div>
                <h3 className="mt-1 font-display text-xl font-black text-deep">
                  {selectedDropPointId ? `${filtered.length} station${filtered.length === 1 ? "" : "s"} available` : "Choose a drop-point to see stations"}
                </h3>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filtered.map((s) => {
                const active = selectedStationId === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStationId(s.id)}
                    className={`group rounded-2xl border p-4 text-left transition ${active ? "border-azure bg-azure/5 shadow-lg" : "border-border bg-white/80 hover:border-azure"}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate font-display text-base font-bold text-deep">{s.name}</div>
                        <div className="truncate text-xs text-muted-foreground">by {s.ownerName}</div>
                      </div>
                      <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold text-deep">
                        <Star className="h-3 w-3 fill-azure text-azure" /> {s.rating.toFixed(1)}
                        <span className="text-muted-foreground">({s.reviewsCount})</span>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5"><Truck className="h-3 w-3" /> {s.deliveries} deliveries</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 uppercase">
                        <ShieldCheck className="h-3 w-3" /> {s.paymentProvider === "mpesa" ? "M-Pesa" : "Airtel"}
                      </span>
                    </div>
                  </button>
                );
              })}
              {selectedDropPointId && filtered.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                  No stations registered here yet. Become the first —{" "}
                  <a className="font-bold text-azure" href="/seller">Partner as Distributor</a>.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

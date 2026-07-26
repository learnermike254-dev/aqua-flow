import { Button } from "@/components/ui/button";
import { ArrowRight, Handshake, Droplet, Building2 } from "lucide-react";
import { LiquidWave } from "./LiquidWave";
import { Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";

export function Hero() {
  const { stations, dropPoints } = useStore();
  const active = stations.filter((s) => s.activated).length;

  return (
    <section className="relative isolate overflow-hidden">
      <LiquidWave />
      <div className="relative mx-auto grid min-h-[92vh] max-w-7xl grid-cols-1 items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            {active} stations live · {dropPoints.length} drop-points
          </span>
          <h1 className="mt-6 font-display text-6xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[7.5rem]">
            AQUA<span className="text-azure"> —</span>
            <br />
            <span className="text-gradient-ocean">Water is Life</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            An architectural network of independent AQUA stations. Select your drop-point, pick a vetted vendor, pay directly with M-Pesa or Airtel, and track every stage in real time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 gap-2 rounded-full bg-white px-7 text-deep hover:bg-white/90">
              <a href="#droppoint">
                Order Water Now <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 gap-2 rounded-full border-white/40 bg-white/10 px-7 text-white backdrop-blur hover:bg-white/20 hover:text-white">
              <Link to="/seller">
                <Handshake className="h-4 w-4" /> Partner as Distributor
              </Link>
            </Button>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6">
            {[
              { k: "Purity", v: "0.01μm" },
              { k: "Stations", v: `${active}+` },
              { k: "Rating", v: "4.9★" },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl glass-dark p-4 text-white">
                <div className="font-display text-2xl font-black">{s.v}</div>
                <div className="text-xs uppercase tracking-widest text-white/60">{s.k}</div>
              </div>
            ))}
          </dl>
        </div>

        {/* Architectural vessel card */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 rounded-[2.5rem] glass-dark" />
            <div className="absolute inset-0 grid grid-rows-6 gap-2 p-6">
              <div className="row-span-3 relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/25 to-white/5">
                <div className="absolute inset-0 grid place-items-center">
                  <Droplet className="h-24 w-24 text-white/80" strokeWidth={1.2} />
                </div>
                <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-widest text-white/70">Vessel · 20L</div>
              </div>
              <div className="row-span-2 grid grid-cols-2 gap-2">
                <div className="rounded-2xl bg-white/10 p-3 text-white">
                  <div className="text-[10px] uppercase tracking-widest text-white/60">Drop-point</div>
                  <div className="mt-1 font-display text-lg font-black">Westlands</div>
                  <div className="text-[10px] text-white/60">Nairobi West</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-white">
                  <div className="text-[10px] uppercase tracking-widest text-white/60">Vendor</div>
                  <div className="mt-1 font-display text-lg font-black truncate">HydroPoint</div>
                  <div className="inline-flex items-center gap-1 text-[10px] text-white/60"><Building2 className="h-3 w-3" /> M-Pesa · 4.9★</div>
                </div>
              </div>
              <div className="row-span-1 grid grid-cols-4 items-center gap-1 rounded-2xl bg-white/10 p-2 text-[10px] text-white/80">
                {["Placed", "Accepted", "Transit", "Delivered"].map((s, i) => (
                  <div key={s} className={`text-center font-bold uppercase tracking-widest ${i <= 1 ? "text-white" : "text-white/50"}`}>{s}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

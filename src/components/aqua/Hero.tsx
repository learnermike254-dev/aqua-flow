import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import { LiquidWave } from "./LiquidWave";
import { Link } from "@tanstack/react-router";

export function Hero() {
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
            Now delivering across the city
          </span>
          <h1 className="mt-6 font-display text-6xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[7.5rem]">
            AQUA<span className="text-azure"> —</span>
            <br />
            <span className="text-gradient-ocean">Water is Life</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Ultra-pure drinking water, delivered to your door or ready at our station. Bottles, crates, and refillable jugs — paid seamlessly via Airtel Money.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 gap-2 rounded-full bg-white px-7 text-deep hover:bg-white/90">
              <a href="#catalog">
                Order Now <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 gap-2 rounded-full border-white/40 bg-white/10 px-7 text-white backdrop-blur hover:bg-white/20 hover:text-white">
              <Link to="/orders">
                <MapPin className="h-4 w-4" /> Track Order
              </Link>
            </Button>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6">
            {[
              { k: "Purity", v: "0.01μm" },
              { k: "Deliveries", v: "12k+" },
              { k: "Rating", v: "4.9★" },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl glass-dark p-4 text-white">
                <div className="font-display text-2xl font-black">{s.v}</div>
                <div className="text-xs uppercase tracking-widest text-white/60">{s.k}</div>
              </div>
            ))}
          </dl>
        </div>

        {/* Bottle art card */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 rounded-[2.5rem] glass-dark" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative">
                <div className="absolute -inset-8 rounded-full bg-azure/40 blur-3xl" />
                <div className="relative flex h-72 w-40 flex-col items-center rounded-t-[5rem] rounded-b-3xl bg-gradient-to-b from-white/70 to-white/20 shadow-2xl backdrop-blur-md">
                  <div className="mt-3 h-6 w-16 rounded-t-md bg-deep/80" />
                  <div className="mt-2 h-2 w-20 rounded bg-white/70" />
                  <div className="mt-8 rounded bg-white/70 px-3 py-1 text-[10px] font-black tracking-widest text-deep">AQUA</div>
                  <div className="mt-1 text-[9px] text-deep/70">WATER · IS · LIFE</div>
                  <div className="mt-auto mb-4 h-3 w-24 rounded-full bg-white/40" />
                </div>
                {/* ripples */}
                <span className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 animate-ripple" />
                <span className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 animate-ripple [animation-delay:-1s]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

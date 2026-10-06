import { Link } from "@tanstack/react-router";
import { Droplet, ShieldCheck, Zap, Leaf } from "lucide-react";

const FEATURES = [
  { icon: Droplet, title: "Multi-stage Purification", desc: "Reverse osmosis + UV + mineralization for a crisp, safe taste." },
  { icon: ShieldCheck, title: "Sealed & Traceable", desc: "Every bottle carries a batch ID and QR you can trace." },
  { icon: Zap, title: "Same-day Delivery", desc: "Order before 4pm and get it before you sleep." },
  { icon: Leaf, title: "Refill. Reuse. Rehydrate.", desc: "Return the 20L jugs — we sanitize, refill and redeliver." },
];

export function Features() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-3xl border border-white/60 bg-white/60 p-6 backdrop-blur-md">
            <div className="grid h-11 w-11 place-items-center rounded-2xl gradient-ocean text-white shadow-lg">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-deep">{f.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/60 gradient-ocean text-white/80">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-3xl font-black text-white">AQUA</div>
          <p className="mt-2 max-w-sm text-sm">Water is life. We deliver purity — bottled, crated, or refilled — right to your door or ready at our station.</p>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-white/60">Explore</div>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link to="/browse" className="hover:text-white">Browse water</Link></li>
            <li><Link to="/orders" className="hover:text-white">Track order</Link></li>
            <li><Link to="/seller" className="hover:text-white">Join as seller</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-white/60">Help</div>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/support" className="hover:text-white">Contact</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">© {new Date().getFullYear()} AQUA · Water is Life</div>
    </footer>
  );
}

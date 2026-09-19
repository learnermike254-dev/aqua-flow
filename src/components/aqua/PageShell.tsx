import { useState, type ReactNode } from "react";
import { Header } from "@/components/aqua/Header";
import { Footer } from "@/components/aqua/Features";
import { CartDrawer } from "@/components/aqua/CartDrawer";
import { AuthDialog } from "@/components/aqua/AuthDialog";
import { CheckoutDialog } from "@/components/aqua/CheckoutDialog";
import { OrderSuccess } from "@/components/aqua/OrderSuccess";

export function PageShell({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [placed, setPlaced] = useState<{ orderId: string; code: string }>({ orderId: "", code: "" });

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header onCart={() => setCartOpen(true)} onAuth={() => setAuthOpen(true)} />
      <main className="flex-1">{children}</main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />
      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        onDone={(orderId, code) => { setPlaced({ orderId, code }); setCheckoutOpen(false); setSuccessOpen(true); }}
      />
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
      <OrderSuccess open={successOpen} onOpenChange={setSuccessOpen} orderId={placed.orderId} code={placed.code} />
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="gradient-ocean px-4 py-16 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        {eyebrow && <div className="text-xs font-bold uppercase tracking-[0.25em] text-white/60">{eyebrow}</div>}
        <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-white/75">{subtitle}</p>}
      </div>
    </section>
  );
}

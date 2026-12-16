import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/aqua/Header";
import { HomeDiscovery } from "@/components/aqua/HomeDiscovery";
import { Hero } from "@/components/aqua/Hero";
import { DropPointSelector } from "@/components/aqua/DropPointSelector";
import { ProductCatalog } from "@/components/aqua/ProductCatalog";
import { FulfillmentSection } from "@/components/aqua/FulfillmentSection";
import { PaymentBanner } from "@/components/aqua/PaymentBanner";
import { Features, Footer } from "@/components/aqua/Features";
import { CartDrawer } from "@/components/aqua/CartDrawer";
import { CheckoutDialog } from "@/components/aqua/CheckoutDialog";
import { AuthDialog } from "@/components/aqua/AuthDialog";
import { OrderSuccess } from "@/components/aqua/OrderSuccess";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AQUA — Water is Life · Pure water, delivered" },
      {
        name: "description",
        content:
          "Ultra-pure drinking water on demand. Bottles, crates and refillable jugs — free station pickup or fast home & office delivery. Pay directly with M-Pesa or Airtel Money.",
      },
      { property: "og:title", content: "AQUA — Water is Life" },
      {
        property: "og:description",
        content:
          "Bottles, crates & 20L jugs. Delivered or picked up. Pay directly with M-Pesa or Airtel Money.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [placed, setPlaced] = useState<{ orderId: string; code: string }>({
    orderId: "",
    code: "",
  });

  return (
    <div className="relative min-h-screen">
      <Header onCart={() => setCartOpen(true)} onAuth={() => setAuthOpen(true)} />
      <Hero />
      <DropPointSelector />
      <HomeDiscovery />
      <ProductCatalog />
      <Features />
      <FulfillmentSection />
      <PaymentBanner onOpen={() => setCheckoutOpen(true)} />
      <Footer />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />
      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        onDone={(orderId, code) => {
          setPlaced({ orderId, code });
          setCheckoutOpen(false);
          setSuccessOpen(true);
        }}
      />
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
      <OrderSuccess
        open={successOpen}
        onOpenChange={setSuccessOpen}
        orderId={placed.orderId}
        code={placed.code}
      />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SellerDashboard } from "@/components/aqua/SellerDashboard";
import { Header } from "@/components/aqua/Header";
import { useState } from "react";
import { AuthDialog } from "@/components/aqua/AuthDialog";

export const Route = createFileRoute("/seller")({
  head: () => ({
    meta: [
      { title: "Seller Hub — AQUA Distributor Dashboard" },
      { name: "description", content: "Register an AQUA station, activate with Ksh 250 deposit, and fulfill live water delivery orders across your zone." },
      { property: "og:title", content: "Seller Hub — AQUA" },
      { property: "og:description", content: "Partner as an AQUA water distributor and manage live deliveries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SellerRoute,
});

function SellerRoute() {
  const [authOpen, setAuthOpen] = useState(false);
  return (
    <div className="relative min-h-screen">
      <Header onCart={() => {}} onAuth={() => setAuthOpen(true)} />
      <SellerDashboard />
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
}

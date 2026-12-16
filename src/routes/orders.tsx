import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/aqua/PageShell";
import { OrdersPage } from "@/components/aqua/OrdersPage";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "My Orders — AQUA" },
      {
        name: "description",
        content:
          "Track your AQUA orders in real time: placed, accepted by station, in transit, and delivered. Save refill preferences.",
      },
      { property: "og:title", content: "My Orders — AQUA" },
      { property: "og:description", content: "Real-time timeline for your AQUA water orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrdersRoute,
});

function OrdersRoute() {
  return (
    <PageShell>
      <OrdersPage />
    </PageShell>
  );
}

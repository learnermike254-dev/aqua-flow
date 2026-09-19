import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/aqua/PageShell";
import { Button } from "@/components/ui/button";
import { useStore, PRODUCTS, DROP_POINTS, formatKES } from "@/lib/store";
import { Star, ShieldCheck, Clock, Phone, Truck, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/station/$stationId")({
  head: () => ({
    meta: [
      { title: "Station profile — AQUA" },
      { name: "description", content: "See an AQUA water station's products, service areas, rating, operating hours and delivery options before you order." },
      { property: "og:title", content: "Station profile — AQUA" },
      { property: "og:description", content: "Verified AQUA water station: products, ratings and delivery areas." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StationProfile,
});

function StationProfile() {
  const { stationId } = Route.useParams();
  const { stations, addToCart, setSelectedStationId, reviews } = useStore();
  const station = stations.find((s) => s.id === stationId);

  if (!station) {
    return (
      <PageShell>
        <PageHero title="Station not found" subtitle="This station may have been deactivated." />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <Button asChild className="rounded-full bg-deep text-white"><Link to="/browse">Browse stations</Link></Button>
        </div>
      </PageShell>
    );
  }

  const areas = station.dropPointIds.map((id) => DROP_POINTS.find((d) => d.id === id)?.name).filter(Boolean);
  const stationReviews = reviews.filter((r) => r.stationId === station.id);

  return (
    <PageShell>
      <PageHero eyebrow="Verified station" title={station.name} subtitle={`Owned by ${station.ownerName} · serving ${areas.join(", ") || "Nairobi"}`} />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-4">
          {[
            { label: "Rating", value: station.rating ? `${station.rating} ★` : "New", icon: Star },
            { label: "Reviews", value: String(station.reviewsCount), icon: ShieldCheck },
            { label: "Deliveries", value: String(station.deliveries), icon: Truck },
            { label: "Hours", value: "7am – 8pm", icon: Clock },
          ].map((s) => (
            <div key={s.label} className="rounded-3xl border border-white/60 bg-white/70 p-5">
              <s.icon className="h-5 w-5 text-azure" />
              <div className="mt-2 font-display text-2xl font-black text-deep">{s.value}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-3xl border border-white/60 bg-white/70 p-5">
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Phone className="h-4 w-4 text-azure" /> {station.contact}</span>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-deep">{station.paymentProvider === "mpesa" ? "M-Pesa" : "Airtel Money"} · {station.paymentNumber}</span>
          <Button onClick={() => { setSelectedStationId(station.id); toast.success("Station selected", { description: station.name }); }} className="ml-auto rounded-full bg-deep text-white">
            Order from this station
          </Button>
        </div>

        <h2 className="mt-12 font-display text-2xl font-black text-deep">Products</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <article key={p.id} className="flex flex-col rounded-3xl border border-white/60 bg-white/70 p-5 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-xl">{p.emoji}</div>
              <h3 className="mt-3 font-display font-bold text-deep">{p.name}</h3>
              <div className="text-xs text-muted-foreground">{p.sizes?.[0] ?? "Accessory"}</div>
              <div className="mt-auto flex items-center justify-between pt-4">
                <span className="font-display text-lg font-black text-deep">{formatKES(p.price)}</span>
                <Button size="sm" className="gap-1 rounded-full bg-deep text-white"
                  onClick={() => {
                    setSelectedStationId(station.id);
                    addToCart({ productId: p.id, name: p.name, size: p.sizes?.[0], variant: p.variants?.[0], unitPrice: p.price, emoji: p.emoji });
                    toast.success("Added to cart", { description: `${p.name} · ${station.name}` });
                  }}>
                  <ShoppingCart className="h-3.5 w-3.5" /> Add
                </Button>
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-12 font-display text-2xl font-black text-deep">Customer feedback</h2>
        {stationReviews.length === 0 ? (
          <p className="mt-3 rounded-3xl border border-dashed border-border bg-white/60 p-8 text-center text-sm text-muted-foreground">No reviews yet for this station.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {stationReviews.map((r) => (
              <li key={r.id} className="rounded-3xl border border-white/60 bg-white/70 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-deep">{r.clientName}</span>
                  <span className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PageShell>
  );
}

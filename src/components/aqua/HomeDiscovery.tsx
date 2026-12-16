import { Link } from "@tanstack/react-router";
import { MapPin, ShoppingBag, Smartphone, Truck, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import productsImg from "@/assets/aqua-products.jpg";

export function HomeDiscovery() {
  const { stations, dropPoints, selectedDropPointId } = useStore();
  const featured = stations
    .filter(
      (s) => s.activated && (!selectedDropPointId || s.dropPointIds.includes(selectedDropPointId)),
    )
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);
  return (
    <>
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-ocean">
            From station to doorstep
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground">
            Your next refill, made simple
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MapPin,
                title: "Browse stations",
                text: "Choose a delivery area and compare nearby stations.",
              },
              {
                icon: ShoppingBag,
                title: "Select your water",
                text: "Bottles, family packs, or refillable water jugs.",
              },
              {
                icon: Smartphone,
                title: "Place your order",
                text: "Choose delivery or pickup and submit your payment reference.",
              },
              {
                icon: Truck,
                title: "Receive your water",
                text: "Follow your order and share feedback after delivery.",
              },
            ].map((step, i) => (
              <li key={step.title} className="border-t border-border pt-5">
                <div className="flex items-center justify-between">
                  <step.icon className="h-6 w-6 text-ocean" />
                  <span className="text-sm font-semibold text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-ocean">
              Local favourites
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">Featured stations</h2>
          </div>
          <Button asChild variant="ghost" size="icon">
            <Link to="/browse" aria-label="Browse all stations">
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
        {featured.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((s) => (
              <article
                key={s.id}
                className="overflow-hidden rounded-lg border border-border bg-card transition hover:shadow-md"
              >
                <img
                  src={productsImg}
                  alt={`Water products available at ${s.name}`}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-4">
                  <p className="flex items-center gap-1 text-sm font-semibold text-ocean">
                    <Star className="h-4 w-4" />
                    {s.rating.toFixed(1)}{" "}
                    <span className="font-normal text-muted-foreground">({s.reviewsCount})</span>
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{s.name}</h3>
                  <p className="mt-1 min-h-10 text-sm text-muted-foreground">
                    {dropPoints
                      .filter((d) => s.dropPointIds.includes(d.id))
                      .map((d) => d.name)
                      .join(" · ")}
                  </p>
                  <Button asChild variant="outline" className="mt-4 w-full">
                    <Link to="/station/$stationId" params={{ stationId: s.id }}>
                      Visit station
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-muted-foreground">No stations available in this area yet.</p>
        )}
      </section>
    </>
  );
}

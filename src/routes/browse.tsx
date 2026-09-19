import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/aqua/PageShell";
import { Button } from "@/components/ui/button";
import { useStore, PRODUCTS, DROP_POINTS, formatKES, type Category } from "@/lib/store";
import { Star, Truck, ShoppingCart, Filter, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/browse")({
  head: () => ({
    meta: [
      { title: "Browse Water & Stations — AQUA" },
      { name: "description", content: "Filter purified water by Nairobi drop-point, station, water type, volume, price and rating. Compare stations and add to cart in one tap." },
      { property: "og:title", content: "Browse Water & Stations — AQUA" },
      { property: "og:description", content: "Compare AQUA stations across Nairobi by price, rating and delivery time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Browse,
});

const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bottles", label: "Bottles" },
  { id: "crates", label: "Crates & Packs" },
  { id: "dispenser", label: "Dispenser Jugs" },
  { id: "accessories", label: "Accessories" },
];

const WATER_TYPES = ["All types", "Purified", "Mineral", "Spring", "Distilled"];
const PAGE_SIZE = 6;

function waterTypeFor(id: string) {
  if (id.startsWith("b-")) return "Mineral";
  if (id.startsWith("c-")) return "Purified";
  if (id.startsWith("d-")) return "Spring";
  return "Distilled";
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-bold transition hover:shadow ${
        active ? "border-transparent bg-deep text-white shadow" : "border-border bg-white text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

function Browse() {
  const { stations, addToCart, selectedDropPointId, setSelectedDropPointId, setSelectedStationId } = useStore();
  const [category, setCategory] = useState<Category | "all">("all");
  const [waterType, setWaterType] = useState("All types");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [minRating, setMinRating] = useState(0);
  const [stationId, setStationId] = useState("all");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);

  const activeStations = stations.filter((s) => s.activated);
  const areaStations = selectedDropPointId
    ? activeStations.filter((s) => s.dropPointIds.includes(selectedDropPointId))
    : activeStations;

  const rows = useMemo(() => {
    const base = areaStations.length ? areaStations : activeStations;
    const list = base
      .filter((s) => stationId === "all" || s.id === stationId)
      .filter((s) => s.rating >= minRating)
      .flatMap((s) =>
        PRODUCTS.filter((p) => category === "all" || p.category === category)
          .filter((p) => waterType === "All types" || waterTypeFor(p.id) === waterType)
          .filter((p) => p.price <= maxPrice)
          .map((p) => ({ station: s, product: p, eta: 25 + (s.deliveries % 5) * 10 }))
      );
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.product.price - b.product.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.product.price - a.product.price);
    if (sort === "rating") sorted.sort((a, b) => b.station.rating - a.station.rating);
    if (sort === "eta") sorted.sort((a, b) => a.eta - b.eta);
    return sorted;
  }, [areaStations, activeStations, stationId, minRating, category, waterType, maxPrice, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const slice = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <PageShell>
      <PageHero
        eyebrow="Marketplace"
        title="Browse pure water near you"
        subtitle="Pick your Nairobi drop-point, then compare stations by price, rating and delivery time."
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-3xl border border-white/60 bg-white/70 p-5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm font-bold text-deep">
            <Filter className="h-4 w-4 text-azure" /> Filters
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Drop-point</div>
              <div className="flex flex-wrap gap-2">
                <Chip active={!selectedDropPointId} onClick={() => { setSelectedDropPointId(""); setPage(1); }}>All Nairobi</Chip>
                {DROP_POINTS.map((d) => (
                  <Chip key={d.id} active={selectedDropPointId === d.id} onClick={() => { setSelectedDropPointId(d.id); setPage(1); }}>
                    {d.name}
                  </Chip>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Category</div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <Chip key={c.id} active={category === c.id} onClick={() => { setCategory(c.id); setPage(1); }}>{c.label}</Chip>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Water type</div>
              <div className="flex flex-wrap gap-2">
                {WATER_TYPES.map((t) => (
                  <Chip key={t} active={waterType === t} onClick={() => { setWaterType(t); setPage(1); }}>{t}</Chip>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Max price · {formatKES(maxPrice)}</span>
                <input
                  type="range" min={30} max={5000} step={10} value={maxPrice}
                  onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
                  className="mt-3 w-full accent-azure"
                  aria-label="Maximum price"
                />
              </label>
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Minimum rating</span>
                <select
                  value={minRating} onChange={(e) => { setMinRating(Number(e.target.value)); setPage(1); }}
                  className="mt-2 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm"
                >
                  <option value={0}>Any rating</option>
                  <option value={4}>4.0+</option>
                  <option value={4.5}>4.5+</option>
                  <option value={4.8}>4.8+</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Station</span>
                <select
                  value={stationId} onChange={(e) => { setStationId(e.target.value); setPage(1); }}
                  className="mt-2 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm"
                >
                  <option value="all">All stations</option>
                  {activeStations.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">{rows.length} results</div>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-xl border border-input bg-white px-3 text-sm">
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Rating</option>
              <option value="eta">Delivery time</option>
            </select>
          </label>
        </div>

        {slice.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-white/60 p-12 text-center">
            <div className="font-display text-xl font-bold text-deep">Nothing matches those filters</div>
            <p className="mt-1 text-sm text-muted-foreground">Try a wider price range or another drop-point.</p>
            <Button onClick={() => { setCategory("all"); setWaterType("All types"); setMaxPrice(5000); setMinRating(0); setStationId("all"); }} className="mt-4 rounded-full bg-deep text-white">
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {slice.map(({ station, product, eta }) => (
              <article key={`${station.id}-${product.id}`} className="group flex flex-col rounded-3xl border border-white/60 bg-white/70 p-5 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-xl">
                <div className="flex items-start justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-2xl">{product.emoji}</div>
                  <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-deep">{waterTypeFor(product.id)}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-deep">{product.name}</h3>
                <div className="text-xs text-muted-foreground">{product.sizes?.[0] ?? "Accessory"}</div>

                <Link to="/station/$stationId" params={{ stationId: station.id }} className="mt-3 flex items-center gap-2 text-sm font-semibold text-deep hover:text-azure">
                  <MapPin className="h-3.5 w-3.5 text-azure" /> {station.name}
                </Link>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{station.rating || "New"} ({station.reviewsCount})</span>
                  <span className="inline-flex items-center gap-1"><Truck className="h-3.5 w-3.5" />{eta} min</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4">
                  <div className="font-display text-xl font-black text-deep">{formatKES(product.price)}</div>
                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm" className="rounded-full">
                      <Link to="/product/$productId" params={{ productId: product.id }}>Details</Link>
                    </Button>
                    <Button
                      size="sm"
                      className="gap-1 rounded-full bg-deep text-white hover:bg-deep/90"
                      onClick={() => {
                        setSelectedStationId(station.id);
                        addToCart({ productId: product.id, name: product.name, size: product.sizes?.[0], variant: product.variants?.[0], unitPrice: product.price, emoji: product.emoji });
                        toast.success("Added to cart", { description: `${product.name} · ${station.name}` });
                      }}
                    >
                      <ShoppingCart className="h-3.5 w-3.5" /> Add
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {pages > 1 && (
          <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Pagination">
            <Button variant="outline" size="sm" className="rounded-full" disabled={current === 1} onClick={() => setPage(current - 1)}>
              <ChevronLeft className="h-4 w-4" /> Previous
            </Button>
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                aria-current={current === i + 1}
                className={`h-9 w-9 rounded-full text-sm font-bold transition ${current === i + 1 ? "bg-deep text-white" : "bg-white text-muted-foreground hover:text-foreground"}`}
              >
                {i + 1}
              </button>
            ))}
            <Button variant="outline" size="sm" className="rounded-full" disabled={current === pages} onClick={() => setPage(current + 1)}>
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </nav>
        )}
      </section>
    </PageShell>
  );
}

import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/aqua/PageShell";
import { Button } from "@/components/ui/button";
import { useStore, PRODUCTS, formatKES } from "@/lib/store";
import { Star, ShieldCheck, Minus, Plus, ShoppingCart, Droplet, Clock, MapPin, Package } from "lucide-react";
import { toast } from "sonner";
import productsImg from "@/assets/aqua-products.jpg";
import purityImg from "@/assets/aqua-purity.jpg";
import deliveryImg from "@/assets/aqua-delivery.jpg";

export const Route = createFileRoute("/product/$productId")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.id === params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.product.name ?? "Water product";
    return {
      meta: [
        { title: `${name} — AQUA` },
        { name: "description", content: `Order ${name} from verified AQUA stations across Nairobi. Purification details, stock status, seller rating and fast delivery.` },
        { property: "og:title", content: `${name} — AQUA` },
        { property: "og:description", content: `Buy ${name} from a verified AQUA water station near you.` },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductDetail,
});

const GALLERY = [productsImg, purityImg, deliveryImg];

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const { stations, addToCart, selectedStationId, setSelectedStationId, reviews } = useStore();
  const activeStations = stations.filter((s) => s.activated);
  const seller = activeStations.find((s) => s.id === selectedStationId) ?? activeStations[0];

  const [img, setImg] = useState(0);
  const [size, setSize] = useState(product.sizes?.[0] ?? "");
  const [variant, setVariant] = useState(product.variants?.[0] ?? "");
  const [qty, setQty] = useState(1);

  const stock = product.price > 3000 ? "Low Stock" : "In Stock";
  const similar = useMemo(() => PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4), [product]);
  const productReviews = reviews.slice(0, 4);
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({ star, pct: star === 5 ? 72 : star === 4 ? 19 : star === 3 ? 6 : star === 2 ? 2 : 1 }));

  return (
    <PageShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <nav className="text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link> / <Link to="/browse" className="hover:text-foreground">Browse</Link> / <span className="text-deep">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/70">
              <img src={GALLERY[img]} alt={`${product.name} from AQUA`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="mt-3 flex gap-3">
              {GALLERY.map((g, i) => (
                <button key={i} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`} className={`overflow-hidden rounded-2xl border-2 transition ${img === i ? "border-azure" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={g} alt="" className="h-20 w-24 object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="font-display text-3xl font-black text-deep sm:text-4xl">{product.name}</h1>
            <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 4.8 · 214 reviews</span>
              <span className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${stock === "In Stock" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{stock}</span>
            </div>

            <div className="mt-4 font-display text-4xl font-black text-deep">{formatKES(product.price)}</div>

            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-secondary p-3"><dt className="text-xs uppercase tracking-widest text-muted-foreground">Purification</dt><dd className="font-semibold text-deep">RO + UV + Mineralised</dd></div>
              <div className="rounded-2xl bg-secondary p-3"><dt className="text-xs uppercase tracking-widest text-muted-foreground">Best before</dt><dd className="font-semibold text-deep">12 months sealed</dd></div>
              <div className="rounded-2xl bg-secondary p-3"><dt className="text-xs uppercase tracking-widest text-muted-foreground">Storage</dt><dd className="font-semibold text-deep">Cool, out of sunlight</dd></div>
              <div className="rounded-2xl bg-secondary p-3"><dt className="text-xs uppercase tracking-widest text-muted-foreground">Volume</dt><dd className="font-semibold text-deep">{product.sizes?.[0] ?? "—"}</dd></div>
            </dl>

            {product.sizes && product.sizes.length > 1 && (
              <div className="mt-5">
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Size</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button key={s} onClick={() => setSize(s)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${size === s ? "border-transparent bg-deep text-white" : "border-border bg-white"}`}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            {product.variants && (
              <div className="mt-5">
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Option</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button key={v} onClick={() => setVariant(v)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${variant === v ? "border-transparent bg-deep text-white" : "border-border bg-white"}`}>{v}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-3 rounded-full border border-border bg-white px-3 py-2">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="grid h-7 w-7 place-items-center rounded-full bg-secondary"><Minus className="h-3.5 w-3.5" /></button>
                <span className="w-6 text-center font-bold text-deep">{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="grid h-7 w-7 place-items-center rounded-full bg-secondary"><Plus className="h-3.5 w-3.5" /></button>
              </div>
              <Button
                className="h-12 flex-1 gap-2 rounded-full bg-deep text-white transition hover:scale-[1.02] hover:bg-deep/90"
                onClick={() => {
                  addToCart({ productId: product.id, name: product.name, size: size || product.sizes?.[0], variant: variant || undefined, unitPrice: product.price, emoji: product.emoji, qty });
                  toast.success("Added to cart", { description: `${qty} × ${product.name}` });
                }}
              >
                <ShoppingCart className="h-5 w-5" /> Add to cart · {formatKES(product.price * qty)}
              </Button>
            </div>

            {seller && (
              <div className="mt-6 rounded-3xl border border-white/60 bg-white/70 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-display text-lg font-bold text-deep">
                      {seller.name} <ShieldCheck className="h-4 w-4 text-azure" aria-label="Verified station" />
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{seller.rating || "New"} ({seller.reviewsCount})</span>
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />2.4 km away</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />Mon–Sat 7am–8pm</span>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm" className="rounded-full">
                    <Link to="/station/$stationId" params={{ stationId: seller.id }}>Visit store</Link>
                  </Button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeStations.map((s) => (
                    <button key={s.id} onClick={() => setSelectedStationId(s.id)} className={`rounded-full border px-3 py-1 text-xs font-bold ${seller.id === s.id ? "border-transparent bg-secondary text-deep" : "border-border bg-white text-muted-foreground"}`}>
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <section className="mt-14 grid gap-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/60 bg-white/70 p-6">
            <h2 className="font-display text-xl font-bold text-deep">Rating breakdown</h2>
            <div className="mt-4 space-y-2">
              {breakdown.map((b) => (
                <div key={b.star} className="flex items-center gap-3 text-xs">
                  <span className="w-6 font-bold text-deep">{b.star}★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-azure" style={{ width: `${b.pct}%` }} />
                  </div>
                  <span className="w-8 text-right text-muted-foreground">{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-bold text-deep">Customer reviews</h2>
            {productReviews.length === 0 ? (
              <div className="mt-4 rounded-3xl border border-dashed border-border bg-white/60 p-8 text-center text-sm text-muted-foreground">
                <Droplet className="mx-auto mb-2 h-5 w-5 text-azure" />
                No reviews yet — place an order and you can be the first to review this station.
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {productReviews.map((r) => (
                  <li key={r.id} className="rounded-3xl border border-white/60 bg-white/70 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-deep">{r.clientName}</span>
                      <span className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="mt-1 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`} />
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-black text-deep">Similar products</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {similar.map((p) => (
              <Link key={p.id} to="/product/$productId" params={{ productId: p.id }} className="rounded-3xl border border-white/60 bg-white/70 p-5 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-xl">{p.emoji}</div>
                <div className="mt-3 font-display font-bold text-deep">{p.name}</div>
                <div className="text-sm text-muted-foreground">{formatKES(p.price)}</div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs text-azure"><Package className="h-3.5 w-3.5" /> View</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

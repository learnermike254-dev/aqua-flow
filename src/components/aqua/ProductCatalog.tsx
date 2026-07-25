import { useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PRODUCTS, formatUGX, useStore, type Category, type Product } from "@/lib/store";
import { Minus, Plus, Check, Sparkles } from "lucide-react";
import { toast } from "sonner";

const CATS: { id: Category; label: string; desc: string }[] = [
  { id: "bottles", label: "Basic Bottles", desc: "Grab-and-go purity" },
  { id: "crates", label: "Crates & Packs", desc: "Stock up for family & office" },
  { id: "dispenser", label: "Dispenser Jugs", desc: "18.9L & 20L refillables" },
  { id: "accessories", label: "Accessories", desc: "Pumps, dispensers, stands" },
];

function ProductCard({ p }: { p: Product }) {
  const { addToCart } = useStore();
  const [size, setSize] = useState(p.sizes?.[0] ?? "");
  const [variant, setVariant] = useState(p.variants?.[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const add = () => {
    addToCart({ productId: p.id, name: p.name, size, variant, qty, unitPrice: p.price, emoji: p.emoji });
    setAdded(true);
    toast.success(`${p.name} added to cart`, { description: `${qty} × ${formatUGX(p.price)}` });
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-azure/20 blur-3xl transition-opacity group-hover:opacity-100" />
      {p.tag && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-deep px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
          <Sparkles className="h-3 w-3" /> {p.tag}
        </span>
      )}
      <div className="grid h-40 place-items-center rounded-2xl gradient-ocean text-6xl text-white shadow-inner">
        <span className="drop-shadow-lg transition-transform group-hover:scale-110">{p.emoji}</span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg font-bold text-deep">{p.name}</h3>
          <p className="text-xs text-muted-foreground">{p.sizes?.join(" · ") ?? "Accessory"}</p>
        </div>
        <div className="text-right font-display text-lg font-black text-deep">{formatUGX(p.price)}</div>
      </div>

      {p.sizes && p.sizes.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`rounded-full border px-3 py-1 text-xs transition ${size === s ? "border-deep bg-deep text-white" : "border-border bg-white/60 text-foreground hover:border-azure"}`}
            >{s}</button>
          ))}
        </div>
      )}
      {p.variants && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.variants.map((v) => (
            <button
              key={v}
              onClick={() => setVariant(v)}
              className={`rounded-full border px-3 py-1 text-xs transition ${variant === v ? "border-azure bg-azure text-white" : "border-border bg-white/60 hover:border-azure"}`}
            >{v}</button>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-full border border-input bg-white/80">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-8 w-8 place-items-center text-deep hover:bg-secondary rounded-l-full"><Minus className="h-3.5 w-3.5" /></button>
          <div className="w-8 text-center text-sm font-bold">{qty}</div>
          <button onClick={() => setQty((q) => q + 1)} className="grid h-8 w-8 place-items-center text-deep hover:bg-secondary rounded-r-full"><Plus className="h-3.5 w-3.5" /></button>
        </div>
        <Button onClick={add} className={`h-9 flex-1 gap-2 rounded-full ${added ? "bg-emerald-600 hover:bg-emerald-600" : "bg-deep hover:bg-deep/90"} text-white`}>
          {added ? (<><Check className="h-4 w-4" /> Added</>) : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}

export function ProductCatalog() {
  const [tab, setTab] = useState<Category>("bottles");
  const items = useMemo(() => PRODUCTS.filter((p) => p.category === tab), [tab]);

  return (
    <section id="catalog" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">The Catalog</div>
          <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-deep sm:text-5xl">
            Every drop, delivered.
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          Choose from single bottles, family crates, refillable jugs and premium accessories. All backed by our purity guarantee.
        </p>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as Category)}>
        <TabsList className="mb-6 h-auto flex-wrap gap-2 bg-transparent p-0">
          {CATS.map((c) => (
            <TabsTrigger
              key={c.id}
              value={c.id}
              className="rounded-full border border-border bg-white/70 px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm data-[state=active]:border-deep data-[state=active]:bg-deep data-[state=active]:text-white"
            >
              {c.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {CATS.map((c) => (
          <TabsContent key={c.id} value={c.id} className="mt-0">
            <p className="mb-4 text-sm text-muted-foreground">{c.desc}</p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

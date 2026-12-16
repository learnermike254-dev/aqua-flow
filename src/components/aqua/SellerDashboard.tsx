import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useStore, formatKES, PRODUCTS, DROP_POINTS, type PayProvider, type Order, type OrderStatus } from "@/lib/store";
import { api } from "@/services/api";
import { toast } from "sonner";
import {
  Building2, ShieldCheck, Star, PackageCheck, Truck, CheckCircle2, Loader2,
  Plus, Handshake, Lock, PackagePlus, ArrowRight, MapPin, ClipboardList,
} from "lucide-react";

const ACTIVATION_FEE = 250; // Ksh

export function SellerDashboard() {
  const {
    stations, addStation, activateStation, currentSellerStationId, setCurrentSellerStationId,
    orders, updateOrder, reviews, createOrder, setRole,
  } = useStore();

  const station = useMemo(
    () => stations.find((s) => s.id === currentSellerStationId) ?? null,
    [stations, currentSellerStationId]
  );

  return (
    <div className="min-h-screen bg-slate-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">Seller Hub</div>
            <h1 className="mt-2 font-display text-4xl font-black text-deep">Distributor Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Onboard your station, activate with a Ksh 250 deposit, and start fulfilling orders.</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="rounded-full" onClick={() => setRole("client")}>
              <Link to="/">Back to shop</Link>
            </Button>
          </div>
        </div>

        {!station ? (
          <Onboarding onCreated={(id) => setCurrentSellerStationId(id)} />
        ) : !station.activated ? (
          <ActivationGate stationId={station.id} onActivated={() => { /* store updates */ }} />
        ) : (
          <Dashboard stationId={station.id} />
        )}

        {/* All stations quick switch */}
        <div className="mt-10 rounded-3xl border border-border bg-white/70 p-5 backdrop-blur-xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-azure">All registered stations</div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {stations.map((s) => (
              <button
                key={s.id}
                onClick={() => setCurrentSellerStationId(s.id)}
                className={`rounded-2xl border p-3 text-left transition ${currentSellerStationId === s.id ? "border-azure bg-azure/5" : "border-border bg-white/80 hover:border-azure"}`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-display font-bold text-deep">{s.name}</div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${s.activated ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                    {s.activated ? "Active" : "Locked"}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-azure text-azure" /> {s.rating.toFixed(1)} · {s.deliveries} deliveries
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  function Dashboard({ stationId }: { stationId: string }) {
    const stationOrders = orders.filter((o) => o.stationId === stationId);
    const incoming = stationOrders.filter((o) => o.status === "placed");
    const active = stationOrders.filter((o) => o.status === "accepted" || o.status === "in_transit");
    const done = stationOrders.filter((o) => o.status === "delivered");
    const stationReviews = reviews.filter((r) => r.stationId === stationId);

    return (
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="min-w-0 space-y-5 lg:col-span-2">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { k: "Incoming", v: incoming.length, icon: PackageCheck },
              { k: "In Progress", v: active.length, icon: Truck },
              { k: "Delivered", v: done.length + (stations.find((s) => s.id === stationId)?.deliveries ?? 0), icon: CheckCircle2 },
              { k: "Rating", v: (stations.find((s) => s.id === stationId)?.rating ?? 0).toFixed(1), icon: Star },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border border-border bg-white/80 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.k}</div>
                  <s.icon className="h-4 w-4 text-azure" />
                </div>
                <div className="mt-1 font-display text-2xl font-black text-deep">{s.v}</div>
              </div>
            ))}
          </div>

          <Tabs defaultValue="incoming">
            <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-lg bg-secondary p-1">
              <TabsTrigger value="incoming" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">Incoming · {incoming.length}</TabsTrigger>
              <TabsTrigger value="active" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">Active · {active.length}</TabsTrigger>
              <TabsTrigger value="done" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">Completed · {done.length}</TabsTrigger>
            </TabsList>
            <TabsContent value="incoming" className="mt-4 space-y-3">
              {incoming.length === 0 ? <EmptyState label="No incoming requests. Sit tight." /> :
                incoming.map((o) => <SellerOrderRow key={o.id} order={o} onAdvance={advance} />)}
            </TabsContent>
            <TabsContent value="active" className="mt-4 space-y-3">
              {active.length === 0 ? <EmptyState label="No active deliveries." /> :
                active.map((o) => <SellerOrderRow key={o.id} order={o} onAdvance={advance} />)}
            </TabsContent>
            <TabsContent value="done" className="mt-4 space-y-3">
              {done.length === 0 ? <EmptyState label="No completed deliveries yet." /> :
                done.map((o) => <SellerOrderRow key={o.id} order={o} onAdvance={advance} />)}
            </TabsContent>
          </Tabs>
        </div>

        <div className="min-w-0 space-y-5">
          <ManualOrder stationId={stationId} />

          <div className="rounded-2xl border border-border bg-white/80 p-5">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">Reviews Hub</div>
              <Star className="h-4 w-4 text-azure" />
            </div>
            <div className="mt-3 space-y-3">
              {stationReviews.length === 0 && <div className="rounded-xl bg-secondary p-3 text-xs text-muted-foreground">No reviews yet. Deliver + delight to earn stars.</div>}
              {stationReviews.slice(0, 5).map((r) => (
                <div key={r.id} className="rounded-xl border border-border p-3">
                  <div className="flex items-center gap-1 text-azure">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-azure text-azure" : "text-muted-foreground/40"}`} />
                    ))}
                    <span className="ml-2 text-xs text-muted-foreground">{r.clientName}</span>
                  </div>
                  {r.comment && <p className="mt-1 text-sm text-foreground">{r.comment}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );

    function advance(id: string) {
      const o = orders.find((x) => x.id === id);
      if (!o) return;
      const next: Record<OrderStatus, OrderStatus> = {
        placed: "accepted",
        accepted: "in_transit",
        in_transit: "delivered",
        delivered: "delivered",
      };
      const nextStatus = next[o.status];
      updateOrder(id, {
        status: nextStatus,
        paymentStatus: nextStatus === "delivered" ? "verified" : o.paymentStatus,
      });
      const msg: Record<OrderStatus, string> = {
        placed: "Order accepted",
        accepted: "Out for delivery",
        in_transit: "Delivery marked complete",
        delivered: "Delivered",
      };
      toast.success(msg[o.status]);
    }
  }
}

function EmptyState({ label }: { label: string }) {
  return <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">{label}</div>;
}

function SellerOrderRow({ order, onAdvance }: { order: Order; onAdvance: (id: string) => void }) {
  const nextLabel: Record<OrderStatus, string> = {
    placed: "Accept Delivery",
    accepted: "Mark Out for Delivery",
    in_transit: "Mark Delivery Complete",
    delivered: "Delivered",
  };
  return (
    <div className="rounded-2xl border border-border bg-white/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-display font-bold text-deep">{order.id}</div>
          <div className="text-xs text-muted-foreground">
            {order.clientName} · {order.items.reduce((n, i) => n + i.qty, 0)} items · {formatKES(order.total)}
            {order.origin === "seller" && <span className="ml-2 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold">Walk-in</span>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-deep">{order.status.replace("_", " ")}</span>
          {order.status !== "delivered" ? (
            <Button size="sm" onClick={() => onAdvance(order.id)} className="rounded-full bg-deep text-white hover:bg-deep/90">
              {nextLabel[order.status]} <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800"><CheckCircle2 className="h-3 w-3" /> Done</span>
          )}
        </div>
      </div>
      <div className="mt-2 text-xs text-muted-foreground">
        {order.fulfillment === "delivery" ? <><MapPin className="mr-1 inline h-3 w-3" />{order.address}</> : <>Pickup · {order.pickupSlot}</>}
        {order.deliverySlot && <> · Preferred time: {order.deliverySlot}</>}
        {order.paymentRef && <> · Ref <span className="font-mono">{order.paymentRef}</span></>}
      </div>
    </div>
  );
}

function Onboarding({ onCreated }: { onCreated: (id: string) => void }) {
  const { addStation, setCurrentSellerStationId } = useStore();
  const [name, setName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [contact, setContact] = useState("");
  const [dropPointIds, setDropPointIds] = useState<string[]>([]);
  const [provider, setProvider] = useState<PayProvider>("mpesa");
  const [paymentNumber, setPaymentNumber] = useState("");

  const toggleDp = (id: string) =>
    setDropPointIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const create = () => {
    if (!name || !ownerName || !contact || !paymentNumber || dropPointIds.length === 0)
      return toast.error("Fill all fields and pick at least one drop-point zone");
    const s = addStation({ name, ownerName, contact, dropPointIds, paymentProvider: provider, paymentNumber });
    setCurrentSellerStationId(s.id);
    onCreated(s.id);
    toast.success("Station registered", { description: "Now activate to unlock the dashboard." });
  };

  return (
    <div className="rounded-3xl border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <Handshake className="h-5 w-5 text-azure" />
        <h2 className="font-display text-2xl font-black text-deep">Partner as Distributor</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Register your station. Activation deposit unlocks live orders.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Station name"><Input value={name} onChange={setName} placeholder="e.g. AquaHub Kileleshwa" /></Field>
        <Field label="Owner / Contact person"><Input value={ownerName} onChange={setOwnerName} placeholder="Full name" /></Field>
        <Field label="Phone"><Input value={contact} onChange={setContact} placeholder="+254 7XX XXX XXX" /></Field>
        <Field label={`${provider === "mpesa" ? "M-Pesa" : "Airtel"} till / number for payouts`}>
          <Input value={paymentNumber} onChange={setPaymentNumber} placeholder="07XX XXX XXX" />
        </Field>
      </div>

      <div className="mt-4">
        <div className="text-sm font-semibold text-deep">Payment provider</div>
        <div className="mt-2 inline-flex rounded-full bg-secondary p-1">
          {(["mpesa", "airtel"] as PayProvider[]).map((p) => (
            <button key={p} onClick={() => setProvider(p)} className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${provider === p ? "bg-deep text-white" : "text-muted-foreground"}`}>
              {p === "mpesa" ? "M-Pesa" : "Airtel"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-semibold text-deep">Service zones (drop-points)</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {DROP_POINTS.map((dp) => {
            const on = dropPointIds.includes(dp.id);
            return (
              <button
                key={dp.id}
                onClick={() => toggleDp(dp.id)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold transition ${on ? "border-deep bg-deep text-white" : "border-border bg-white text-foreground hover:border-azure"}`}
              >
                <MapPin className="h-3 w-3" /> {dp.name}
              </button>
            );
          })}
        </div>
      </div>

      <Button onClick={create} className="mt-6 rounded-full bg-deep text-white hover:bg-deep/90">
        Register station <ArrowRight className="ml-1 h-4 w-4" />
      </Button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-sm font-semibold text-deep">{label}</div>
      <div className="mt-1">{children}</div>
    </label>
  );
}
function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className="h-11 w-full rounded-xl border border-input bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
  );
}

function ActivationGate({ stationId, onActivated }: { stationId: string; onActivated: () => void }) {
  const { stations, activateStation } = useStore();
  const station = stations.find((s) => s.id === stationId)!;
  const [provider, setProvider] = useState<PayProvider>(station.paymentProvider);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (code.trim().length < 6) return toast.error("Enter the transaction reference from your payment");
    setLoading(true);
    try {
      const res = await api.activateStation({ stationId, provider, code });
      activateStation(stationId, res.reference);
      toast.success("Station activated!", { description: `Deposit verified · Ref ${res.reference}` });
      onActivated();
    } catch (e) { toast.error(String(e)); }
    finally { setLoading(false); }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-azure" />
          <h2 className="font-display text-2xl font-black text-deep">Activate {station.name}</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">Deposit <b className="text-deep">Ksh {ACTIVATION_FEE}</b> to unlock live order fulfillment.</p>

        <div className="mt-6 inline-flex rounded-full bg-secondary p-1">
          {(["mpesa", "airtel"] as PayProvider[]).map((p) => (
            <button key={p} onClick={() => setProvider(p)} className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${provider === p ? "bg-deep text-white" : "text-muted-foreground"}`}>
              {p === "mpesa" ? "M-Pesa" : "Airtel"}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-secondary p-3 text-sm text-muted-foreground">
          Send <b className="text-deep">Ksh {ACTIVATION_FEE}</b> via {provider === "mpesa" ? "M-Pesa (Paybill 400200)" : "Airtel Money (Paybill 220220)"} — Account: <span className="font-mono font-bold text-deep">{station.id}</span>.
          <br />Then paste your reference code below.
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-input bg-white px-3">
          <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Reference code"
            className="h-11 flex-1 bg-transparent text-sm outline-none tracking-widest" />
        </div>
        <Button onClick={submit} disabled={loading} className="mt-4 h-11 w-full rounded-full bg-deep text-white hover:bg-deep/90">
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Verifying…</> : `Activate for Ksh ${ACTIVATION_FEE}`}
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-3xl gradient-ocean p-8 text-white">
        <div className="text-xs uppercase tracking-[0.3em] text-white/70">Once activated</div>
        <h3 className="mt-2 font-display text-3xl font-black">Unlock the pipeline</h3>
        <ul className="mt-6 space-y-3 text-sm text-white/85">
          {[
            "Live incoming order queue",
            "Accept / Out for Delivery / Complete flow",
            "Instant M-Pesa or Airtel payouts to your number",
            "Ratings & reviews hub to grow your reach",
            "Initiate walk-in / phone-in orders for offline clients",
          ].map((t) => (
            <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> {t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ManualOrder({ stationId }: { stationId: string }) {
  const { createOrder, stations } = useStore();
  const station = stations.find((s) => s.id === stationId)!;
  const [productId, setProductId] = useState(PRODUCTS[0].id);
  const [qty, setQty] = useState(1);
  const [clientName, setClientName] = useState("");
  const [address, setAddress] = useState("");
  const [dropPointId, setDropPointId] = useState(station.dropPointIds[0] ?? DROP_POINTS[0].id);
  const [provider, setProvider] = useState<PayProvider>(station.paymentProvider);
  const [paymentRef, setPaymentRef] = useState("");

  const submit = () => {
    if (!clientName) return toast.error("Enter client name");
    if (!address) return toast.error("Enter delivery location");
    const p = PRODUCTS.find((x) => x.id === productId)!;
    const item = {
      key: `${p.id}||`,
      productId: p.id, name: p.name, qty, unitPrice: p.price, emoji: p.emoji,
      size: p.sizes?.[0], variant: p.variants?.[0],
    };
    const subtotal = p.price * qty;
    const deliveryFee = 150;
    const total = subtotal + deliveryFee;
    const o = createOrder({
      items: [item],
      subtotal, deliveryFee, total,
      fulfillment: "delivery",
      dropPointId,
      stationId,
      address,
      paymentProvider: provider,
      paymentRef: paymentRef || undefined,
      paymentStatus: paymentRef ? "submitted" : "awaiting",
      clientName,
      origin: "seller",
    });
    toast.success("Manual order created", { description: `${o.id} · ${clientName}` });
    setClientName(""); setAddress(""); setPaymentRef(""); setQty(1);
  };

  return (
    <div className="rounded-2xl border border-border bg-white/80 p-5">
      <div className="flex items-center justify-between">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">Initiate Client Request</div>
        <PackagePlus className="h-4 w-4 text-azure" />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">Log a walk-in or phone-in order on the client's behalf.</p>
      <div className="mt-3 space-y-2">
        <Input value={clientName} onChange={setClientName} placeholder="Client name" />
        <select value={productId} onChange={(e) => setProductId(e.target.value)}
          className="h-10 w-full rounded-xl border border-input bg-white px-3 text-sm">
          {PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.emoji} {p.name} — {formatKES(p.price)}</option>)}
        </select>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Qty</span>
          <input type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            className="h-10 w-20 rounded-xl border border-input bg-white px-3 text-sm" />
        </div>
        <select value={dropPointId} onChange={(e) => setDropPointId(e.target.value)}
          className="h-10 w-full rounded-xl border border-input bg-white px-3 text-sm">
          {DROP_POINTS.filter((d) => station.dropPointIds.includes(d.id)).map((d) => (
            <option key={d.id} value={d.id}>{d.name} · {d.zone}</option>
          ))}
        </select>
        <Input value={address} onChange={setAddress} placeholder="Delivery address / notes" />
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full bg-secondary p-1">
            {(["mpesa", "airtel"] as PayProvider[]).map((p) => (
              <button key={p} onClick={() => setProvider(p)} className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${provider === p ? "bg-deep text-white" : "text-muted-foreground"}`}>
                {p === "mpesa" ? "M-Pesa" : "Airtel"}
              </button>
            ))}
          </div>
          <input value={paymentRef} onChange={(e) => setPaymentRef(e.target.value.toUpperCase())} placeholder="Ref (optional)"
            className="h-10 min-w-0 flex-1 rounded-xl border border-input bg-white px-3 text-sm tracking-widest" />
        </div>
        <Button onClick={submit} className="mt-1 w-full rounded-full bg-deep text-white hover:bg-deep/90">
          <Plus className="h-4 w-4" /> Create order
        </Button>
      </div>
    </div>
  );
}

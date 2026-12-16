import { useEffect, useState } from "react";
import { useStore, formatKES, type OrderStatus, type Order } from "@/lib/store";
import {
  CheckCircle2,
  Circle,
  PackageCheck,
  Truck,
  Store,
  MapPin,
  Clock,
  QrCode,
  PackageOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { QRCodeSVG } from "qrcode.react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BuyerPreferences } from "./BuyerPreferences";
import { ReviewModal } from "./ReviewModal";

const STEPS: {
  key: OrderStatus;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "placed", label: "Order Placed", icon: PackageCheck },
  { key: "accepted", label: "Accepted by Station", icon: CheckCircle2 },
  { key: "in_transit", label: "In Transit / Out for Delivery", icon: Truck },
  { key: "delivered", label: "Delivered", icon: PackageOpen },
];

function statusIndex(s: OrderStatus) {
  return STEPS.findIndex((x) => x.key === s);
}

function OrderCard({ order }: { order: Order }) {
  const { stations, dropPoints } = useStore();
  const idx = statusIndex(order.status);
  const station = stations.find((s) => s.id === order.stationId);
  const dp = dropPoints.find((d) => d.id === order.dropPointId);
  return (
    <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/80 shadow-sm backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Order</div>
          <div className="font-display text-xl font-black text-deep">{order.id}</div>
          {station && (
            <div className="mt-0.5 text-xs text-muted-foreground">
              via {station.name}
              {dp ? ` · ${dp.name}` : ""}
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${order.paymentStatus === "verified" ? "bg-emerald-100 text-emerald-800" : order.paymentStatus === "submitted" ? "bg-sky-100 text-sky-800" : "bg-amber-100 text-amber-800"}`}
          >
            {order.paymentProvider === "mpesa" ? "M-Pesa" : "Airtel"} · {order.paymentStatus}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 font-semibold text-deep">
            {order.fulfillment === "delivery" ? (
              <Truck className="h-3 w-3" />
            ) : (
              <Store className="h-3 w-3" />
            )}
            {order.fulfillment}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2 p-5">
          {/* Horizontal pipeline */}
          <ol className="flex items-center gap-2">
            {STEPS.map((s, i) => {
              const done = i <= idx;
              const current = i === idx && order.status !== "delivered";
              const Icon = done ? s.icon : Circle;
              return (
                <li key={s.key} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`grid h-9 w-9 place-items-center rounded-full transition ${done ? "bg-deep text-white" : "bg-secondary text-muted-foreground"} ${current ? "ring-4 ring-azure/30" : ""}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div
                      className={`mt-1.5 max-w-24 text-center text-[10px] font-bold uppercase tracking-wider ${done ? "text-deep" : "text-muted-foreground"}`}
                    >
                      {s.label}
                    </div>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`mx-1 h-0.5 flex-1 ${i < idx ? "bg-deep" : "bg-border"}`} />
                  )}
                </li>
              );
            })}
          </ol>

          <div className="mt-5 rounded-2xl bg-secondary p-4 text-sm">
            <div className="font-semibold text-deep">Items</div>
            <ul className="mt-1 space-y-1 text-muted-foreground">
              {order.items.map((i) => (
                <li key={i.key} className="flex justify-between">
                  <span>
                    {i.qty}× {i.name} {i.size ? `(${i.size})` : ""}
                  </span>
                  <span>{formatKES(i.unitPrice * i.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex justify-between border-t border-border pt-2 font-bold text-deep">
              <span>Total</span>
              <span>{formatKES(order.total)}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
            {order.deliverySlot && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {order.deliverySlot}
              </span>
            )}
            {order.fulfillment === "delivery" ? (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {order.address}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {order.pickupSlot}
              </span>
            )}
            {order.paymentRef && (
              <span className="inline-flex items-center gap-1 font-mono">
                Ref {order.paymentRef}
              </span>
            )}
          </div>
        </div>

        <div className="border-t border-border p-5 lg:border-l lg:border-t-0">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Verification
          </div>
          <div className="mt-1 font-display text-3xl font-black tracking-widest text-deep">
            {order.verificationCode}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Show this code (or the QR) to the rider / at pickup.
          </p>
          <div className="mt-3 max-w-40">
            <QRCodeSVG
              value={JSON.stringify({ orderId: order.id, code: order.verificationCode })}
              title={`Verification for ${order.id}`}
              size={144}
              fgColor="var(--primary)"
              bgColor="var(--card)"
              marginSize={2}
            />
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
            <QrCode className="h-3 w-3" /> AQUA · {order.id}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrdersPage() {
  const { orders, reviews } = useStore();
  const [tab, setTab] = useState("all");
  const [dismissed, setDismissed] = useState<string[]>([]);
  const visibleOrders = orders.filter((o) =>
    tab === "active"
      ? o.status !== "delivered"
      : tab === "history"
        ? o.status === "delivered"
        : true,
  );
  const [reviewOrder, setReviewOrder] = useState<Order | null>(null);

  // Auto-trigger review modal when an order transitions to delivered and isn't reviewed
  useEffect(() => {
    const pending = orders.find(
      (o) =>
        o.status === "delivered" &&
        !o.reviewed &&
        !dismissed.includes(o.id) &&
        o.origin === "client",
    );
    if (pending && !reviewOrder) setReviewOrder(pending);
  }, [orders, reviewOrder, dismissed]);

  return (
    <div className="min-h-screen bg-slate-white">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-azure">My Orders</div>
            <h1 className="mt-2 font-display text-4xl font-black text-deep">
              Your water, your way
            </h1>
          </div>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/browse">Browse water</Link>
          </Button>
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start gap-1 bg-secondary p-1">
            <TabsTrigger value="all">All orders</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="reminders">Refill reminders</TabsTrigger>
            <TabsTrigger value="reviews">My reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="reminders">
            <BuyerPreferences />
          </TabsContent>
          <TabsContent value="reviews">
            <h2 className="mb-4 text-2xl font-bold">Your feedback</h2>
            {reviews.length ? (
              reviews.map((r) => (
                <article key={r.id} className="border-b border-border py-4">
                  <p className="font-semibold">
                    {r.rating}/5 · {r.clientName}
                  </p>
                  <p className="mt-1 text-muted-foreground">{r.comment}</p>
                </article>
              ))
            ) : (
              <p className="py-8 text-muted-foreground">
                Your reviews will appear here after a delivered order.
              </p>
            )}
          </TabsContent>
          {["all", "active", "history"].map((value) => (
            <TabsContent key={value} value={value}>
              {visibleOrders.length === 0 ? (
                <div className="grid place-items-center rounded-3xl border border-dashed border-border bg-white/60 p-16 text-center">
                  <div>
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-secondary">
                      <PackageCheck className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="mt-4 text-muted-foreground">
                      {tab === "history"
                        ? "No delivered orders yet."
                        : tab === "active"
                          ? "No active orders right now."
                          : "Your first refill is just a few taps away."}
                    </p>
                    <Button
                      asChild
                      className="mt-4 rounded-full bg-deep text-white hover:bg-deep/90"
                    >
                      <Link to="/browse">Browse water</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {visibleOrders.map((o) => (
                    <OrderCard key={o.id} order={o} />
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
      <ReviewModal
        order={reviewOrder}
        onClose={() => {
          if (reviewOrder) setDismissed((prev) => [...prev, reviewOrder.id]);
          setReviewOrder(null);
        }}
      />
    </div>
  );
}

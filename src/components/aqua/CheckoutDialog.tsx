import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useStore, formatKES } from "@/lib/store";
import { api } from "@/services/api";
import { checkoutError, DELIVERY_SLOTS, PICKUP_SLOTS } from "@/lib/checkout-validation";
import { Smartphone, Loader2, Store, Truck, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onDone: (orderId: string, code: string) => void;
}
const fieldClass =
  "mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
export function CheckoutDialog({ open, onOpenChange, onDone }: Props) {
  const {
    cart,
    subtotal,
    deliveryFee,
    fulfillment,
    setFulfillment,
    address,
    setAddress,
    dropoffNotes,
    setDropoffNotes,
    pickupSlot,
    setPickupSlot,
    deliverySlot,
    setDeliverySlot,
    createOrder,
    clearCart,
    stations,
    dropPoints,
    selectedStationId,
    selectedDropPointId,
    setSelectedStationId,
    setSelectedDropPointId,
  } = useStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const total = subtotal + deliveryFee;
  const available = useMemo(
    () => stations.filter((s) => s.activated && s.dropPointIds.includes(selectedDropPointId)),
    [stations, selectedDropPointId],
  );
  const station = available.find((s) => s.id === selectedStationId);
  useEffect(() => {
    setCode("");
    setError(null);
  }, [open, selectedStationId]);
  const submit = async () => {
    if (loading) return;
    const issue = checkoutError({
      itemCount: cart.length,
      dropPointId: selectedDropPointId,
      ...(station ? { station } : {}),
      fulfillment,
      address,
      slot: fulfillment === "pickup" ? pickupSlot : deliverySlot,
      code,
    });
    setError(issue);
    if (issue || !station) return;
    setLoading(true);
    try {
      const res = await api.verifyMobileMoneyCode({
        provider: station.paymentProvider,
        code: code.trim(),
        orderId: "pending",
        stationNumber: station.paymentNumber,
      });
      const order = createOrder({
        items: cart,
        subtotal,
        deliveryFee,
        total,
        fulfillment,
        dropPointId: selectedDropPointId,
        stationId: station.id,
        ...(fulfillment === "delivery"
          ? {
              address: `${address.trim()}${dropoffNotes.trim() ? ` — ${dropoffNotes.trim()}` : ""}`,
              deliverySlot,
            }
          : { pickupSlot }),
        paymentProvider: station.paymentProvider,
        paymentRef: res.reference,
        paymentStatus:
          res.status === "verified"
            ? "verified"
            : res.status === "submitted"
              ? "submitted"
              : "awaiting",
      });
      clearCart();
      toast.success("Order placed", {
        description:
          res.status === "verified"
            ? "Payment verified by the payment service."
            : "Your station will confirm the payment reference.",
      });
      onDone(order.id, order.verificationCode);
    } catch {
      setError("Payment failed — try again. Your cart has been kept.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!loading) onOpenChange(v);
      }}
    >
      <DialogContent className="max-h-[90dvh] max-w-lg overflow-y-auto bg-background p-5 sm:p-6">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Complete your order</DialogTitle>
          <DialogDescription>
            Choose your station and delivery details before submitting payment.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={fulfillment === "delivery" ? "default" : "outline"}
            onClick={() => setFulfillment("delivery")}
          >
            <Truck className="h-4 w-4" />
            Delivery
          </Button>
          <Button
            variant={fulfillment === "pickup" ? "default" : "outline"}
            onClick={() => setFulfillment("pickup")}
          >
            <Store className="h-4 w-4" />
            Free pickup
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="checkout-area" className="text-sm font-semibold">
              Delivery area
            </label>
            <select
              id="checkout-area"
              disabled={loading}
              value={selectedDropPointId}
              onChange={(e) => {
                setSelectedDropPointId(e.target.value);
                setSelectedStationId("");
              }}
              className={fieldClass}
            >
              <option value="">Choose area</option>
              {dropPoints.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="checkout-station" className="text-sm font-semibold">
              Station
            </label>
            <select
              id="checkout-station"
              disabled={loading || !selectedDropPointId}
              value={station?.id ?? ""}
              onChange={(e) => setSelectedStationId(e.target.value)}
              className={fieldClass}
            >
              <option value="">Choose station</option>
              {available.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {fulfillment === "delivery" ? (
          <>
            <div>
              <label htmlFor="checkout-address" className="text-sm font-semibold">
                Delivery address
              </label>
              <input
                id="checkout-address"
                autoComplete="street-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, building, apartment"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="checkout-notes" className="text-sm font-semibold">
                Drop-off instructions{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input
                id="checkout-notes"
                value={dropoffNotes}
                onChange={(e) => setDropoffNotes(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="checkout-slot" className="text-sm font-semibold">
                Preferred delivery time
              </label>
              <select
                id="checkout-slot"
                value={deliverySlot}
                onChange={(e) => setDeliverySlot(e.target.value)}
                className={fieldClass}
              >
                <option value="">Choose time</option>
                {DELIVERY_SLOTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <p className="mt-1 text-xs text-muted-foreground">
                Your station will confirm availability.
              </p>
            </div>
          </>
        ) : (
          <div>
            <label htmlFor="checkout-pickup" className="text-sm font-semibold">
              Pickup time
            </label>
            <select
              id="checkout-pickup"
              value={pickupSlot}
              onChange={(e) => setPickupSlot(e.target.value)}
              className={fieldClass}
            >
              <option value="">Choose time</option>
              {PICKUP_SLOTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted-foreground">
              Confirm pickup location and opening hours with your station.
            </p>
          </div>
        )}
        <div className="space-y-2 border-y border-border py-4 text-sm">
          <div className="flex justify-between">
            <span>Water & accessories</span>
            <span>{formatKES(subtotal)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>{fulfillment === "pickup" ? "Pickup" : "Delivery"}</span>
            <span>{formatKES(deliveryFee)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>{formatKES(total)}</span>
          </div>
        </div>
        {station && (
          <div className="rounded-lg bg-secondary p-4">
            <p className="flex items-center gap-2 font-semibold">
              <Smartphone className="h-4 w-4" />
              {station.paymentProvider === "mpesa" ? "M-Pesa" : "Airtel Money"} · {station.name}
            </p>
            <p className="mt-2 text-sm">
              Send {formatKES(total)} to{" "}
              <strong className="font-mono">{station.paymentNumber}</strong>, then enter your
              reference.
            </p>
            {!import.meta.env.VITE_API_BASE_URL && (
              <p className="mt-2 text-xs font-medium text-muted-foreground">
                Demo checkout — use a sample reference. Do not send real money.
              </p>
            )}
          </div>
        )}
        <div>
          <label htmlFor="checkout-code" className="text-sm font-semibold">
            Transaction reference
          </label>
          <input
            id="checkout-code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="e.g. SKI7GH2X9K"
            className={fieldClass}
            aria-describedby="payment-state"
          />
          <p
            id="payment-state"
            className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"
          >
            <ShieldCheck className="h-3 w-3" />
            Reference submission is not payment confirmation.
          </p>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Button onClick={submit} disabled={loading || !cart.length} className="h-12 w-full">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting…
            </>
          ) : (
            `Place order · ${formatKES(total)}`
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

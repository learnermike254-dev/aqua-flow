import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useStore, formatKES, type PayProvider } from "@/lib/store";
import { api } from "@/services/api";
import { Smartphone, ShieldCheck, Loader2, KeyRound, CheckCircle2, Copy, Store as StoreIcon } from "lucide-react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onDone: (orderId: string, code: string) => void;
}

type PayStatus = "idle" | "awaiting" | "submitted" | "verified";

export function CheckoutDialog({ open, onOpenChange, onDone }: Props) {
  const {
    cart, subtotal, deliveryFee, fulfillment, address, dropoffNotes, pickupSlot,
    createOrder, clearCart, stations, selectedStationId, selectedDropPointId, setSelectedStationId,
    user,
  } = useStore();
  const total = subtotal + deliveryFee;
  const station = useMemo(() => stations.find((s) => s.id === selectedStationId), [stations, selectedStationId]);

  const [provider, setProvider] = useState<PayProvider>(station?.paymentProvider ?? "mpesa");
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<PayStatus>("idle");
  const [reference, setReference] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!selectedDropPointId) return toast.error("Select a drop-point first");
    if (!station) return toast.error("Select a station vendor first");
    if (fulfillment === "delivery" && !address) return toast.error("Enter a delivery address");
    if (fulfillment === "pickup" && !pickupSlot) return toast.error("Pick a time slot");
    if (code.trim().length < 6) return toast.error("Enter the transaction reference from your payment");

    setLoading(true);
    try {
      setStatus("awaiting");
      const res = await api.verifyMobileMoneyCode({ provider, code, orderId: "pending", stationNumber: station.paymentNumber });
      setReference(res.reference);
      setStatus("submitted");

      const order = createOrder({
        items: cart,
        subtotal, deliveryFee, total,
        fulfillment,
        dropPointId: selectedDropPointId,
        stationId: station.id,
        address: fulfillment === "delivery" ? `${address}${dropoffNotes ? ` — ${dropoffNotes}` : ""}` : undefined,
        pickupSlot: fulfillment === "pickup" ? pickupSlot : undefined,
        paymentProvider: provider,
        paymentRef: res.reference,
        paymentStatus: "submitted",
      });
      clearCart();
      toast.success("Order placed", { description: `Sent to ${station.name}` });
      setTimeout(() => {
        setStatus("verified");
        onDone(order.id, order.verificationCode);
      }, 800);
    } catch (e) {
      toast.error("Payment failed", { description: String(e) });
      setStatus("idle");
    } finally {
      setLoading(false);
    }
  };

  const StatusBadge = () => {
    const map = {
      idle: { label: "Not started", cls: "bg-white/15 text-white" },
      awaiting: { label: "Verifying…", cls: "bg-amber-100 text-amber-800" },
      submitted: { label: "Payment Submitted", cls: "bg-sky-100 text-sky-800" },
      verified: { label: "Verified", cls: "bg-emerald-100 text-emerald-800" },
    } as const;
    const s = map[status];
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${s.cls}`}>
        {status === "awaiting" && <Loader2 className="h-3 w-3 animate-spin" />}
        {status === "submitted" && <ShieldCheck className="h-3 w-3" />}
        {status === "verified" && <CheckCircle2 className="h-3 w-3" />}
        {s.label}
      </span>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg overflow-hidden border-white/40 bg-white/95 p-0 backdrop-blur-xl">
        <div className="relative gradient-ocean p-6 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display text-2xl text-white">
              <Smartphone className="h-6 w-6" /> Direct Mobile Money
            </DialogTitle>
            <DialogDescription className="text-white/70">
              Pay {formatKES(total)} directly to your chosen AQUA station vendor.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4"><StatusBadge /></div>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6">
          {!station ? (
            <div className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              <StoreIcon className="mx-auto mb-2 h-6 w-6 text-azure" />
              Select a drop-point and station vendor first.
              <div className="mt-3">
                {stations.filter(s => s.activated).slice(0, 3).map(s => (
                  <button key={s.id} onClick={() => setSelectedStationId(s.id)} className="m-1 rounded-full border border-border bg-white px-3 py-1 text-xs">
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-border bg-secondary p-4">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Paying to</div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display text-lg font-black text-deep">{station.name}</div>
                    <div className="text-xs text-muted-foreground">{station.ownerName} · {station.contact}</div>
                  </div>
                  <div className="rounded-xl bg-white px-3 py-2 text-right">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{station.paymentProvider === "mpesa" ? "M-Pesa" : "Airtel"}</div>
                    <div className="font-mono font-bold text-deep">{station.paymentNumber}</div>
                  </div>
                </div>
              </div>

              <Tabs value={provider} onValueChange={(v) => setProvider(v as PayProvider)} className="mt-4">
                <TabsList className="grid w-full grid-cols-2 rounded-full bg-secondary p-1">
                  <TabsTrigger value="mpesa" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">M-Pesa</TabsTrigger>
                  <TabsTrigger value="airtel" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">Airtel Money</TabsTrigger>
                </TabsList>
                <TabsContent value={provider} className="mt-4 space-y-3">
                  <div className="rounded-xl bg-white p-3 text-xs text-muted-foreground">
                    1. Send <span className="font-bold text-deep">{formatKES(total)}</span> via {provider === "mpesa" ? "M-Pesa" : "Airtel Money"} to <span className="font-mono font-bold text-deep">{station.paymentNumber}</span>.<br />
                    2. Paste the confirmation code below to verify.
                  </div>
                  <label className="text-sm font-semibold text-deep">Transaction reference code</label>
                  <div className="flex items-center gap-2 rounded-xl border border-input bg-white px-3">
                    <KeyRound className="h-4 w-4 text-muted-foreground" />
                    <input
                      value={code}
                      onChange={(e) => setCode(e.target.value.toUpperCase())}
                      placeholder={provider === "mpesa" ? "e.g. SKI7GH2X9K" : "e.g. AMX981273"}
                      className="h-11 flex-1 bg-transparent text-sm outline-none tracking-widest"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              {reference && (
                <div className="mt-4 flex items-center justify-between rounded-xl bg-secondary p-3 text-sm">
                  <span className="text-muted-foreground">Reference</span>
                  <div className="flex items-center gap-2 font-mono font-bold text-deep">
                    {reference}
                    <button onClick={() => { navigator.clipboard.writeText(reference); toast("Copied"); }}>
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              )}

              <Button onClick={submit} disabled={loading || cart.length === 0} className="mt-5 h-11 w-full rounded-full bg-deep text-white hover:bg-deep/90">
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Processing…</> : `Verify & Place Order · ${formatKES(total)}`}
              </Button>
              {user ? null : (
                <p className="mt-2 text-center text-[11px] text-muted-foreground">Placing as guest — sign in to track across devices.</p>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

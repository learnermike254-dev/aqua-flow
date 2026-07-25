import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useStore, formatUGX } from "@/lib/store";
import { api } from "@/services/api";
import { Smartphone, ShieldCheck, Loader2, KeyRound, CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onDone: (orderId: string, code: string) => void;
}

type PayStatus = "idle" | "awaiting" | "submitted" | "verified";

export function CheckoutDialog({ open, onOpenChange, onDone }: Props) {
  const { cart, subtotal, deliveryFee, fulfillment, address, dropoffNotes, pickupSlot, createOrder, clearCart } = useStore();
  const total = subtotal + deliveryFee;

  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<PayStatus>("idle");
  const [reference, setReference] = useState<string>("");
  const [mode, setMode] = useState<"push" | "code">("push");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (fulfillment === "delivery" && !address) return toast.error("Enter a delivery address first");
    if (fulfillment === "pickup" && !pickupSlot) return toast.error("Pick a time slot");
    if (mode === "push" && !/^\+?\d{9,15}$/.test(phone.replace(/\s/g, ""))) return toast.error("Enter a valid Airtel phone");
    if (mode === "code" && code.trim().length < 6) return toast.error("Enter a valid transaction code (e.g. AMX981273)");

    setLoading(true);
    try {
      if (mode === "push") {
        setStatus("awaiting");
        const res = await api.airtelPush({ phone, amount: total, orderId: "pending" });
        setReference(res.reference);
        setStatus("submitted");
        toast.success("USSD prompt sent", { description: "Approve on your Airtel phone to complete payment." });
      } else {
        const res = await api.airtelVerifyCode({ code, orderId: "pending" });
        setReference(res.reference);
        setStatus("submitted");
        toast.success("Payment code submitted", { description: `Ref ${res.reference}` });
      }

      // Finalize order (mock: mark submitted; verified happens on driver/HQ confirm)
      const order = createOrder({
        items: cart,
        subtotal, deliveryFee, total,
        fulfillment,
        address: fulfillment === "delivery" ? `${address}${dropoffNotes ? ` — ${dropoffNotes}` : ""}` : undefined,
        pickupSlot: fulfillment === "pickup" ? pickupSlot : undefined,
        paymentRef: reference || (mode === "code" ? code : undefined),
        paymentStatus: "submitted",
      });
      clearCart();
      setTimeout(() => {
        setStatus("verified");
        onDone(order.id, order.verificationCode);
      }, 900);
    } catch (e) {
      toast.error("Payment failed", { description: String(e) });
      setStatus("idle");
    } finally {
      setLoading(false);
    }
  };

  const StatusBadge = () => {
    const map = {
      idle: { label: "Not started", cls: "bg-secondary text-muted-foreground" },
      awaiting: { label: "Awaiting Payment", cls: "bg-amber-100 text-amber-800" },
      submitted: { label: "Payment Code Submitted", cls: "bg-sky-100 text-sky-800" },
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
              <Smartphone className="h-6 w-6" /> Airtel Mobile Money
            </DialogTitle>
            <DialogDescription className="text-white/70">
              Pay {formatUGX(total)} securely. Choose USSD push or enter a payment code.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4"><StatusBadge /></div>
        </div>

        <div className="p-6">
          <Tabs value={mode} onValueChange={(v) => setMode(v as "push" | "code")}>
            <TabsList className="grid w-full grid-cols-2 rounded-full bg-secondary p-1">
              <TabsTrigger value="push" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">USSD Push</TabsTrigger>
              <TabsTrigger value="code" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">Payment Code</TabsTrigger>
            </TabsList>

            <TabsContent value="push" className="mt-4 space-y-3">
              <label className="text-sm font-semibold text-deep">Airtel phone number</label>
              <div className="flex items-center gap-2 rounded-xl border border-input bg-white px-3">
                <span className="text-sm text-muted-foreground">+256</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="7XX XXX XXX"
                  className="h-11 flex-1 bg-transparent text-sm outline-none" />
              </div>
              <p className="text-xs text-muted-foreground">A confirmation prompt will appear on your phone. Approve to complete.</p>
            </TabsContent>

            <TabsContent value="code" className="mt-4 space-y-3">
              <label className="text-sm font-semibold text-deep">Airtel Transaction Code</label>
              <div className="flex items-center gap-2 rounded-xl border border-input bg-white px-3">
                <KeyRound className="h-4 w-4 text-muted-foreground" />
                <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="e.g. AMX981273"
                  className="h-11 flex-1 bg-transparent text-sm outline-none tracking-widest" />
              </div>
              <p className="text-xs text-muted-foreground">Paid manually? Enter the transaction reference — verified upon delivery or pickup.</p>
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
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Processing…</> : `Pay ${formatUGX(total)}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

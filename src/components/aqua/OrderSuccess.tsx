import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  orderId: string;
  code: string;
}

export function OrderSuccess({ open, onOpenChange, orderId, code }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md overflow-hidden border-white/40 bg-white/95 p-0 backdrop-blur-xl">
        <div className="gradient-ocean p-6 text-white">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white/15 backdrop-blur">
            <CheckCircle2 className="h-8 w-8 text-white" />
          </div>
          <DialogHeader className="mt-3 text-center">
            <DialogTitle className="text-center font-display text-2xl text-white">Order placed!</DialogTitle>
            <DialogDescription className="text-center text-white/80">
              Order {orderId} · follow payment and delivery status in My Orders
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="p-6 text-center">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Verification Code</div>
          <div className="mt-2 flex items-center justify-center gap-2 font-display text-4xl font-black tracking-[0.4em] text-deep">
            {code}
            <button onClick={() => { navigator.clipboard.writeText(code); toast("Copied"); }} className="text-muted-foreground">
              <Copy className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Present this code (or the QR from My Orders) at pickup or to the delivery rider.</p>
          <div className="mt-5 flex gap-2">
            <Button asChild className="flex-1 rounded-full bg-deep text-white hover:bg-deep/90">
              <Link to="/orders">View Order</Link>
            </Button>
            <Button variant="outline" className="flex-1 rounded-full" onClick={() => onOpenChange(false)}>Keep shopping</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

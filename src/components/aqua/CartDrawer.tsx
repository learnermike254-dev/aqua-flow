import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetDescription,
} from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useStore, formatKES as formatUGX } from "@/lib/store";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, onOpenChange, onCheckout }: Props) {
  const { cart, updateQty, removeFromCart, subtotal, deliveryFee, fulfillment } = useStore();
  const total = subtotal + deliveryFee;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 border-l-white/40 bg-white/90 backdrop-blur-xl sm:max-w-md">
        <SheetHeader className="border-b border-border pb-4">
          <SheetTitle className="font-display text-2xl text-deep">Your Cart</SheetTitle>
          <SheetDescription>Review your water and delivery total before checkout.</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4">
          {cart.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-secondary">
                  <ShoppingBag className="h-7 w-7 text-muted-foreground" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">Your cart is empty.</p>
                <Button asChild className="mt-4">
                  <Link to="/browse" onClick={() => onOpenChange(false)}>
                    Browse water
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((i) => (
                <li
                  key={i.key}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-white/80 p-3"
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl gradient-ocean text-2xl">
                    {i.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold text-deep">{i.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {[i.size, i.variant].filter(Boolean).join(" · ") || "—"}
                    </div>
                    <div className="mt-1 text-sm font-bold text-deep">
                      {formatUGX(i.unitPrice * i.qty)}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${i.name}`}
                      onClick={() => removeFromCart(i.key)}
                      className="h-9 w-9 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="inline-flex items-center rounded-full border border-input bg-white">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Decrease ${i.name} quantity`}
                        disabled={i.qty <= 1}
                        onClick={() => updateQty(i.key, i.qty - 1)}
                        className="h-9 w-9"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <div className="w-6 text-center text-xs font-bold">{i.qty}</div>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Increase ${i.name} quantity`}
                        onClick={() => updateQty(i.key, i.qty + 1)}
                        className="h-9 w-9"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <SheetFooter className="mt-auto border-t border-border pt-4">
          <div className="w-full space-y-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatUGX(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>{fulfillment === "pickup" ? "Pickup" : "Delivery"}</span>
              <span>{fulfillment === "pickup" ? "Free" : formatUGX(deliveryFee)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 font-display text-lg font-black text-deep">
              <span>Total</span>
              <span>{formatUGX(total)}</span>
            </div>
            <Button
              disabled={cart.length === 0}
              onClick={onCheckout}
              className="mt-3 h-11 w-full rounded-full bg-deep text-white hover:bg-deep/90"
            >
              Checkout with M-Pesa / Airtel
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

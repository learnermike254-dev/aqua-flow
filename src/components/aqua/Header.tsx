import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Droplet, ShoppingCart, User2, Store, Menu, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useStore } from "@/lib/store";

interface Props {
  onCart: () => void;
  onAuth: () => void;
}
const LINKS = [
  ["/browse", "Browse water"],
  ["/orders", "My orders"],
  ["/about", "About"],
  ["/support", "Support"],
  ["/seller", "Seller Hub"],
] as const;

export function Header({ onCart, onAuth }: Props) {
  const { cart, user, role, setRole } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.reduce((n, i) => n + i.qty, 0);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            to="/"
            aria-label="AQUA home"
            className="flex shrink-0 items-center gap-2 text-primary"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
              <Droplet className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-extrabold">
              AQUA<span className="text-ocean">·</span>
            </span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden min-w-0 items-center gap-5 text-sm xl:flex"
          >
            {LINKS.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="whitespace-nowrap text-muted-foreground transition hover:text-primary"
                activeProps={{ className: "font-semibold text-primary" }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={onAuth}
            aria-label={user ? "Your account" : "Sign in"}
            className="h-11 max-w-36 gap-2"
          >
            <User2 className="h-4 w-4 shrink-0" />
            <span className="hidden truncate sm:inline">{user?.name ?? "Sign in"}</span>
          </Button>
          <Button
            size="sm"
            onClick={onCart}
            aria-label={`Open cart${count ? `, ${count} items` : ""}`}
            className="relative h-11 gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="rounded-full bg-primary-foreground px-1.5 text-xs font-bold text-primary">
                {count}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation"
            onClick={() => setMenuOpen(true)}
            className="h-11 w-11 xl:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent className="flex w-full max-w-sm flex-col bg-background">
          <SheetHeader className="text-left">
            <SheetTitle className="font-display text-2xl">AQUA</SheetTitle>
            <SheetDescription>Water is Life</SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="mt-6 grid gap-2">
            {LINKS.map(([to, label]) => (
              <Button asChild key={to} variant="ghost" className="h-12 justify-start">
                <Link
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  activeProps={{ className: "bg-secondary font-bold text-primary" }}
                >
                  {label}
                </Link>
              </Button>
            ))}
          </nav>
          <div className="mt-auto border-t border-border pt-5">
            <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">
              Marketplace view
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={role === "client" ? "default" : "outline"}
                onClick={() => {
                  setRole("client");
                  setMenuOpen(false);
                }}
              >
                <User2 className="h-4 w-4" />
                Buyer
              </Button>
              <Button asChild variant={role === "seller" ? "default" : "outline"}>
                <Link
                  to="/seller"
                  onClick={() => {
                    setRole("seller");
                    setMenuOpen(false);
                  }}
                >
                  <Store className="h-4 w-4" />
                  Seller
                </Link>
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

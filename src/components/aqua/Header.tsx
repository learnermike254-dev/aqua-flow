import { Link } from "@tanstack/react-router";
import { Droplet, ShoppingCart, User2, Store, UserCircle2, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

interface Props {
  onCart: () => void;
  onAuth: () => void;
}

export function Header({ onCart, onAuth }: Props) {
  const { cart, user, role, setRole } = useStore();
  const count = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl gradient-ocean text-white shadow-lg">
            <Droplet className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div className="font-display text-xl font-black tracking-tight text-deep">
            AQUA<span className="ml-1 text-azure">·</span>
          </div>
        </Link>

        <nav className="ml-6 hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#droppoint" className="hover:text-foreground">Drop-points</a>
          <a href="#catalog" className="hover:text-foreground">Catalog</a>
          <a href="#fulfillment" className="hover:text-foreground">Delivery</a>
          <Link to="/orders" className="hover:text-foreground">Track Order</Link>
          <Link to="/seller" className="hover:text-foreground">Seller Hub</Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Role switcher */}
          <div className="hidden items-center gap-1 rounded-full border border-border bg-white/70 p-1 sm:inline-flex">
            <button
              onClick={() => setRole("client")}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${role === "client" ? "bg-deep text-white shadow" : "text-muted-foreground hover:text-foreground"}`}
            >
              <UserCircle2 className="h-3.5 w-3.5" /> Client
            </button>
            <Link
              to="/seller"
              onClick={() => setRole("seller")}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${role === "seller" ? "bg-deep text-white shadow" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Store className="h-3.5 w-3.5" /> Seller
            </Link>
          </div>

          <Button variant="ghost" size="sm" onClick={onAuth} className="gap-2">
            <User2 className="h-4 w-4" />
            <span className="hidden sm:inline">{user ? user.name : "Sign in"}</span>
          </Button>
          {role === "seller" ? (
            <Button asChild size="sm" className="gap-2 bg-deep text-white hover:bg-deep/90">
              <Link to="/seller"><LayoutDashboard className="h-4 w-4" /><span className="hidden sm:inline">Dashboard</span></Link>
            </Button>
          ) : (
            <Button size="sm" onClick={onCart} className="relative gap-2 bg-deep text-white hover:bg-deep/90">
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-azure px-1 text-[10px] font-bold text-white shadow">
                  {count}
                </span>
              )}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

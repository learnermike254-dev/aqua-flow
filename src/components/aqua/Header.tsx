import { Link } from "@tanstack/react-router";
import { Droplet, ShoppingCart, User2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

interface Props {
  onCart: () => void;
  onAuth: () => void;
}

export function Header({ onCart, onAuth }: Props) {
  const { cart, user } = useStore();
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
          <a href="#catalog" className="hover:text-foreground">Shop</a>
          <a href="#fulfillment" className="hover:text-foreground">Delivery</a>
          <a href="#payment" className="hover:text-foreground">Airtel Pay</a>
          <Link to="/orders" className="hover:text-foreground">Track Order</Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search water, jugs, pumps…"
              className="h-9 w-56 rounded-full border border-input bg-white/70 pl-8 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>
          <Button variant="ghost" size="sm" onClick={onAuth} className="gap-2">
            <User2 className="h-4 w-4" />
            <span className="hidden sm:inline">{user ? user.name : "Sign in"}</span>
          </Button>
          <Button size="sm" onClick={onCart} className="relative gap-2 bg-deep text-white hover:bg-deep/90">
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-azure px-1 text-[10px] font-bold text-white shadow">
                {count}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}

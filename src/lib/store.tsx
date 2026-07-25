import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Category = "bottles" | "crates" | "dispenser" | "accessories";
export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number; // in local currency units
  sizes?: string[];
  variants?: string[]; // e.g. Refill Only / New Bottle + Water
  tag?: string;
  emoji: string;
}

export const PRODUCTS: Product[] = [
  { id: "b-500", name: "Aqua Pure 500ml", category: "bottles", price: 1500, sizes: ["500ml"], emoji: "💧", tag: "Everyday" },
  { id: "b-1000", name: "Aqua Pure 1L", category: "bottles", price: 2500, sizes: ["1L"], emoji: "💦" },
  { id: "b-1500", name: "Aqua Pure 1.5L", category: "bottles", price: 3500, sizes: ["1.5L"], emoji: "🫗", tag: "Popular" },

  { id: "c-6", name: "Family 6-Pack", category: "crates", price: 12000, sizes: ["6 × 1.5L"], emoji: "📦" },
  { id: "c-12", name: "Office 12-Pack", category: "crates", price: 22000, sizes: ["12 × 1L"], emoji: "📦", tag: "Best Value" },

  { id: "d-19", name: "Aqua Jug 18.9L", category: "dispenser", price: 25000, sizes: ["18.9L"], variants: ["Refill Only", "New Bottle + Water"], emoji: "🪣", tag: "Home & Office" },
  { id: "d-20", name: "Aqua Jug 20L", category: "dispenser", price: 27000, sizes: ["20L"], variants: ["Refill Only", "New Bottle + Water"], emoji: "🪣" },

  { id: "a-pump", name: "Manual Pump", category: "accessories", price: 8000, emoji: "🔧" },
  { id: "a-elec", name: "Electric Dispenser", category: "accessories", price: 95000, emoji: "⚡", tag: "Premium" },
  { id: "a-stand", name: "Aqua Stand", category: "accessories", price: 45000, emoji: "🧱" },
];

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  size?: string;
  variant?: string;
  qty: number;
  unitPrice: number;
  emoji: string;
}

export type Fulfillment = "pickup" | "delivery";
export type OrderStatus = "placed" | "verified" | "preparing" | "out" | "completed";
export interface Order {
  id: string;
  createdAt: number;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  fulfillment: Fulfillment;
  address?: string;
  pickupSlot?: string;
  paymentRef?: string;
  paymentStatus: "awaiting" | "submitted" | "verified";
  status: OrderStatus;
  verificationCode: string;
}

export interface User { id: string; email: string; name: string; }

interface StoreState {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "key" | "qty"> & { qty?: number }) => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  subtotal: number;

  fulfillment: Fulfillment;
  setFulfillment: (f: Fulfillment) => void;
  address: string;
  setAddress: (a: string) => void;
  dropoffNotes: string;
  setDropoffNotes: (s: string) => void;
  pickupSlot: string;
  setPickupSlot: (s: string) => void;
  deliveryFee: number;

  user: User | null;
  setUser: (u: User | null) => void;

  orders: Order[];
  createOrder: (o: Omit<Order, "id" | "createdAt" | "verificationCode" | "status">) => Order;
  updateOrder: (id: string, patch: Partial<Order>) => void;
}

const StoreCtx = createContext<StoreState | null>(null);

function genCode(len = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [address, setAddress] = useState("");
  const [dropoffNotes, setDropoffNotes] = useState("");
  const [pickupSlot, setPickupSlot] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // Persist minimal state
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("aqua-state");
      if (raw) {
        const s = JSON.parse(raw);
        setCart(s.cart ?? []);
        setOrders(s.orders ?? []);
        setUser(s.user ?? null);
        setFulfillment(s.fulfillment ?? "delivery");
      }
    } catch { /* noop */ }
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("aqua-state", JSON.stringify({ cart, orders, user, fulfillment }));
  }, [cart, orders, user, fulfillment]);

  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.unitPrice * i.qty, 0), [cart]);
  const deliveryFee = useMemo(() => {
    if (fulfillment === "pickup") return 0;
    if (!cart.length) return 0;
    const base = 5000;
    const perItem = Math.max(0, cart.reduce((n, i) => n + i.qty, 0) - 1) * 500;
    return base + perItem;
  }, [fulfillment, cart]);

  const value: StoreState = {
    cart,
    addToCart: (item) => {
      setCart((prev) => {
        const key = `${item.productId}|${item.size ?? ""}|${item.variant ?? ""}`;
        const existing = prev.find((p) => p.key === key);
        if (existing) return prev.map((p) => p.key === key ? { ...p, qty: p.qty + (item.qty ?? 1) } : p);
        return [...prev, { ...item, qty: item.qty ?? 1, key }];
      });
    },
    updateQty: (key, qty) => setCart((prev) => prev.map((p) => p.key === key ? { ...p, qty: Math.max(1, qty) } : p)),
    removeFromCart: (key) => setCart((prev) => prev.filter((p) => p.key !== key)),
    clearCart: () => setCart([]),
    subtotal,

    fulfillment, setFulfillment,
    address, setAddress,
    dropoffNotes, setDropoffNotes,
    pickupSlot, setPickupSlot,
    deliveryFee,

    user, setUser,

    orders,
    createOrder: (o) => {
      const order: Order = {
        ...o,
        id: `AQ-${Date.now().toString(36).toUpperCase()}`,
        createdAt: Date.now(),
        verificationCode: genCode(),
        status: "placed",
      };
      setOrders((prev) => [order, ...prev]);
      return order;
    },
    updateOrder: (id, patch) => setOrders((prev) => prev.map((o) => o.id === id ? { ...o, ...patch } : o)),
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export function formatUGX(n: number) {
  return new Intl.NumberFormat("en-UG", { style: "currency", currency: "UGX", maximumFractionDigits: 0 }).format(n);
}

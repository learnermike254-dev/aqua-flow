import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Category = "bottles" | "crates" | "dispenser" | "accessories";
export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  sizes?: string[];
  variants?: string[];
  tag?: string;
  emoji: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "b-500",
    name: "Aqua Pure 500ml",
    category: "bottles",
    price: 30,
    sizes: ["500ml"],
    emoji: "💧",
    tag: "Everyday",
  },
  {
    id: "b-1000",
    name: "Aqua Pure 1L",
    category: "bottles",
    price: 55,
    sizes: ["1L"],
    emoji: "💦",
  },
  {
    id: "b-1500",
    name: "Aqua Pure 1.5L",
    category: "bottles",
    price: 80,
    sizes: ["1.5L"],
    emoji: "🫗",
    tag: "Popular",
  },

  {
    id: "c-6",
    name: "Family 6-Pack",
    category: "crates",
    price: 420,
    sizes: ["6 × 1.5L"],
    emoji: "📦",
  },
  {
    id: "c-12",
    name: "Office 12-Pack",
    category: "crates",
    price: 780,
    sizes: ["12 × 1L"],
    emoji: "📦",
    tag: "Best Value",
  },

  {
    id: "d-19",
    name: "Aqua Jug 18.9L",
    category: "dispenser",
    price: 650,
    sizes: ["18.9L"],
    variants: ["Refill Only", "New Bottle + Water"],
    emoji: "🪣",
    tag: "Home & Office",
  },
  {
    id: "d-20",
    name: "Aqua Jug 20L",
    category: "dispenser",
    price: 720,
    sizes: ["20L"],
    variants: ["Refill Only", "New Bottle + Water"],
    emoji: "🪣",
  },

  { id: "a-pump", name: "Manual Pump", category: "accessories", price: 350, emoji: "🔧" },
  {
    id: "a-elec",
    name: "Electric Dispenser",
    category: "accessories",
    price: 4200,
    emoji: "⚡",
    tag: "Premium",
  },
  { id: "a-stand", name: "Aqua Stand", category: "accessories", price: 1800, emoji: "🧱" },
];

export interface DropPoint {
  id: string;
  name: string;
  zone: string;
  coordinates?: { lat: number; lng: number };
}

export const DROP_POINTS: DropPoint[] = [
  { id: "dp-westlands", name: "Westlands", zone: "Nairobi West" },
  { id: "dp-kilimani", name: "Kilimani", zone: "Nairobi Central" },
  { id: "dp-karen", name: "Karen", zone: "Nairobi South-West" },
  { id: "dp-ruaka", name: "Ruaka", zone: "Kiambu" },
  { id: "dp-thika", name: "Thika Town", zone: "Kiambu" },
  { id: "dp-mombasa-nyali", name: "Nyali", zone: "Mombasa" },
];

export interface Station {
  id: string;
  name: string;
  ownerName: string;
  contact: string;
  dropPointIds: string[];
  paymentProvider: "mpesa" | "airtel";
  paymentNumber: string; // vendor's payment credentials
  rating: number;
  reviewsCount: number;
  activated: boolean;
  activationRef?: string;
  deliveries: number;
  createdAt: number;
}

const SEED_STATIONS: Station[] = [
  {
    id: "st-hydro-westlands",
    name: "HydroPoint Westlands",
    ownerName: "James Otieno",
    contact: "+254 712 345 678",
    dropPointIds: ["dp-westlands", "dp-kilimani"],
    paymentProvider: "mpesa",
    paymentNumber: "0712345678",
    rating: 4.9,
    reviewsCount: 128,
    activated: true,
    deliveries: 412,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 90,
  },
  {
    id: "st-blue-karen",
    name: "BlueSpring Karen",
    ownerName: "Amina Wanjiru",
    contact: "+254 722 998 100",
    dropPointIds: ["dp-karen", "dp-kilimani"],
    paymentProvider: "airtel",
    paymentNumber: "0733111222",
    rating: 4.8,
    reviewsCount: 74,
    activated: true,
    deliveries: 231,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 60,
  },
  {
    id: "st-crystal-ruaka",
    name: "CrystalDrop Ruaka",
    ownerName: "Peter Kamau",
    contact: "+254 701 555 010",
    dropPointIds: ["dp-ruaka", "dp-thika"],
    paymentProvider: "mpesa",
    paymentNumber: "0701555010",
    rating: 4.7,
    reviewsCount: 51,
    activated: true,
    deliveries: 178,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 45,
  },
  {
    id: "st-coast-nyali",
    name: "CoastPure Nyali",
    ownerName: "Salma Yusuf",
    contact: "+254 745 202 020",
    dropPointIds: ["dp-mombasa-nyali"],
    paymentProvider: "mpesa",
    paymentNumber: "0745202020",
    rating: 4.9,
    reviewsCount: 96,
    activated: true,
    deliveries: 302,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 120,
  },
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
export type OrderStatus = "placed" | "accepted" | "in_transit" | "delivered";
export type PayProvider = "mpesa" | "airtel";

export interface Review {
  id: string;
  orderId: string;
  stationId: string;
  rating: number;
  comment: string;
  createdAt: number;
  clientName: string;
}

export interface Order {
  id: string;
  createdAt: number;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  fulfillment: Fulfillment;
  address?: string;
  dropPointId: string;
  stationId: string;
  pickupSlot?: string;
  deliverySlot?: string;
  paymentProvider: PayProvider;
  paymentRef?: string;
  paymentStatus: "awaiting" | "submitted" | "verified";
  status: OrderStatus;
  verificationCode: string;
  clientName: string;
  reviewed?: boolean;
  origin: "client" | "seller"; // seller = walk-in / phone-in
}

export interface User {
  id: string;
  email: string;
  name: string;
}
export type Role = "client" | "seller";

interface StoreState {
  role: Role;
  setRole: (r: Role) => void;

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
  deliverySlot: string;
  setDeliverySlot: (s: string) => void;
  pickupSlot: string;
  setPickupSlot: (s: string) => void;
  deliveryFee: number;

  dropPoints: DropPoint[];
  selectedDropPointId: string;
  setSelectedDropPointId: (id: string) => void;

  stations: Station[];
  addStation: (
    s: Omit<Station, "id" | "rating" | "reviewsCount" | "activated" | "deliveries" | "createdAt">,
  ) => Station;
  activateStation: (id: string, ref: string) => void;
  currentSellerStationId: string | null;
  setCurrentSellerStationId: (id: string | null) => void;

  selectedStationId: string;
  setSelectedStationId: (id: string) => void;

  user: User | null;
  setUser: (u: User | null) => void;

  orders: Order[];
  createOrder: (
    o: Omit<
      Order,
      "id" | "createdAt" | "verificationCode" | "status" | "reviewed" | "clientName" | "origin"
    > & {
      clientName?: string;
      origin?: "client" | "seller";
    },
  ) => Order;
  updateOrder: (id: string, patch: Partial<Order>) => void;

  reviews: Review[];
  addReview: (r: Omit<Review, "id" | "createdAt">) => void;
}

const StoreCtx = createContext<StoreState | null>(null);

function genCode(len = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("client");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [address, setAddress] = useState("");
  const [dropoffNotes, setDropoffNotes] = useState("");
  const [pickupSlot, setPickupSlot] = useState("");
  const [deliverySlot, setDeliverySlot] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stations, setStations] = useState<Station[]>(SEED_STATIONS);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedDropPointId, setSelectedDropPointId] = useState<string>("");
  const [selectedStationId, setSelectedStationId] = useState<string>("");
  const [currentSellerStationId, setCurrentSellerStationId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("aqua-state-v2");
      if (raw) {
        const s = JSON.parse(raw);
        setCart(s.cart ?? []);
        setOrders(s.orders ?? []);
        setUser(s.user ?? null);
        setFulfillment(s.fulfillment ?? "delivery");
        setAddress(s.address ?? "");
        setDropoffNotes(s.dropoffNotes ?? "");
        setPickupSlot(s.pickupSlot ?? "");
        setDeliverySlot(s.deliverySlot ?? "");
        setStations(s.stations ?? SEED_STATIONS);
        setReviews(s.reviews ?? []);
        setSelectedDropPointId(s.selectedDropPointId ?? "");
        setSelectedStationId(s.selectedStationId ?? "");
        setCurrentSellerStationId(s.currentSellerStationId ?? null);
        setRole(s.role ?? "client");
      }
    } catch {
      /* Keep default state if saved data is unavailable. */
    }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!hydrated) return;
    try {
      localStorage.setItem(
        "aqua-state-v2",
        JSON.stringify({
          cart,
          orders,
          user,
          fulfillment,
          stations,
          reviews,
          address,
          dropoffNotes,
          pickupSlot,
          deliverySlot,
          selectedDropPointId,
          selectedStationId,
          currentSellerStationId,
          role,
        }),
      );
    } catch {
      /* Browser storage may be unavailable. */
    }
  }, [
    hydrated,
    cart,
    orders,
    user,
    fulfillment,
    stations,
    reviews,
    selectedDropPointId,
    selectedStationId,
    currentSellerStationId,
    role,
    address,
    dropoffNotes,
    pickupSlot,
    deliverySlot,
  ]);

  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.unitPrice * i.qty, 0), [cart]);
  const deliveryFee = useMemo(() => {
    if (fulfillment === "pickup") return 0;
    if (!cart.length) return 0;
    const base = 150;
    const perItem = Math.max(0, cart.reduce((n, i) => n + i.qty, 0) - 1) * 20;
    return base + perItem;
  }, [fulfillment, cart]);

  const value: StoreState = {
    role,
    setRole,

    cart,
    addToCart: (item) => {
      setCart((prev) => {
        const key = `${item.productId}|${item.size ?? ""}|${item.variant ?? ""}`;
        const existing = prev.find((p) => p.key === key);
        if (existing)
          return prev.map((p) => (p.key === key ? { ...p, qty: p.qty + (item.qty ?? 1) } : p));
        return [...prev, { ...item, qty: item.qty ?? 1, key }];
      });
    },
    updateQty: (key, qty) =>
      setCart((prev) => prev.map((p) => (p.key === key ? { ...p, qty: Math.max(1, qty) } : p))),
    removeFromCart: (key) => setCart((prev) => prev.filter((p) => p.key !== key)),
    clearCart: () => setCart([]),
    subtotal,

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
    deliveryFee,

    dropPoints: DROP_POINTS,
    selectedDropPointId,
    setSelectedDropPointId,

    stations,
    addStation: (s) => {
      const station: Station = {
        ...s,
        id: `st-${Date.now().toString(36)}`,
        rating: 0,
        reviewsCount: 0,
        activated: false,
        deliveries: 0,
        createdAt: Date.now(),
      };
      setStations((prev) => [station, ...prev]);
      return station;
    },
    activateStation: (id, ref) =>
      setStations((prev) =>
        prev.map((s) => (s.id === id ? { ...s, activated: true, activationRef: ref } : s)),
      ),
    currentSellerStationId,
    setCurrentSellerStationId,

    selectedStationId,
    setSelectedStationId,

    user,
    setUser,

    orders,
    createOrder: (o) => {
      const order: Order = {
        ...o,
        clientName: o.clientName ?? user?.name ?? "Walk-in Client",
        origin: o.origin ?? "client",
        id: `AQ-${Date.now().toString(36).toUpperCase()}`,
        createdAt: Date.now(),
        verificationCode: genCode(),
        status: "placed",
      };
      setOrders((prev) => [order, ...prev]);
      return order;
    },
    updateOrder: (id, patch) =>
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o))),

    reviews,
    addReview: (r) => {
      const review: Review = { ...r, id: `rv-${Date.now().toString(36)}`, createdAt: Date.now() };
      setReviews((prev) => [review, ...prev]);
      // Update station rating & mark order reviewed
      setStations((prev) =>
        prev.map((s) => {
          if (s.id !== r.stationId) return s;
          const total = s.rating * s.reviewsCount + r.rating;
          const count = s.reviewsCount + 1;
          return { ...s, rating: Math.round((total / count) * 10) / 10, reviewsCount: count };
        }),
      );
      setOrders((prev) => prev.map((o) => (o.id === r.orderId ? { ...o, reviewed: true } : o)));
    },
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export function formatKES(n: number) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(n);
}
// Back-compat alias so existing imports keep working
export const formatUGX = formatKES;

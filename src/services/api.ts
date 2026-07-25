// Modular API service layer. Swap mock=true for real backend calls.
const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";
const MOCK = !BASE_URL;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface AirtelPushPayload { phone: string; amount: number; orderId: string; }
export interface AirtelCodePayload { code: string; orderId: string; }
export interface PaymentResult { status: "pending" | "submitted" | "verified"; reference: string; }

export const api = {
  async airtelPush(p: AirtelPushPayload): Promise<PaymentResult> {
    if (MOCK) { await wait(1600); return { status: "pending", reference: `AMX${Math.floor(Math.random()*1e6)}` }; }
    return request("/payments/airtel/push", { method: "POST", body: JSON.stringify(p) });
  },
  async airtelVerifyCode(p: AirtelCodePayload): Promise<PaymentResult> {
    if (MOCK) { await wait(1200); return { status: "submitted", reference: p.code }; }
    return request("/payments/airtel/verify", { method: "POST", body: JSON.stringify(p) });
  },
  async createOrder(payload: unknown): Promise<{ id: string }> {
    if (MOCK) { await wait(600); return { id: `AQ-${Date.now().toString(36).toUpperCase()}` }; }
    return request("/orders", { method: "POST", body: JSON.stringify(payload) });
  },
  async login(email: string, _password: string): Promise<{ id: string; email: string; name: string }> {
    if (MOCK) { await wait(500); return { id: "u_" + email, email, name: email.split("@")[0] }; }
    return request("/auth/login", { method: "POST", body: JSON.stringify({ email, password: _password }) });
  },
  async register(email: string, _password: string, name: string): Promise<{ id: string; email: string; name: string }> {
    if (MOCK) { await wait(500); return { id: "u_" + email, email, name }; }
    return request("/auth/register", { method: "POST", body: JSON.stringify({ email, password: _password, name }) });
  },
};

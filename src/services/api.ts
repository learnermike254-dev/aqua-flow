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

export type PayProvider = "mpesa" | "airtel";
export interface MMVerifyPayload { provider: PayProvider; code: string; orderId: string; stationNumber: string; }
export interface PaymentResult { status: "pending" | "submitted" | "verified"; reference: string; }

export const api = {
  async verifyMobileMoneyCode(p: MMVerifyPayload): Promise<PaymentResult> {
    if (MOCK) { await wait(900); return { status: "submitted", reference: p.code }; }
    return request(`/api/v1/payments/${p.provider}/verify/`, { method: "POST", body: JSON.stringify(p) });
  },
  async activateStation(p: { stationId: string; provider: PayProvider; code: string }): Promise<PaymentResult> {
    if (MOCK) { await wait(1100); return { status: "verified", reference: p.code }; }
    return request(`/api/v1/stations/${p.stationId}/activate/`, { method: "POST", body: JSON.stringify(p) });
  },
  async createOrder(payload: unknown): Promise<{ id: string }> {
    if (MOCK) { await wait(400); return { id: `AQ-${Date.now().toString(36).toUpperCase()}` }; }
    return request("/api/v1/orders/", { method: "POST", body: JSON.stringify(payload) });
  },
  async listStations(dropPointId?: string): Promise<unknown[]> {
    if (MOCK) { await wait(150); return []; }
    return request(`/api/v1/stations/${dropPointId ? `?drop_point=${dropPointId}` : ""}`);
  },
  async submitReview(payload: { orderId: string; stationId: string; rating: number; comment: string }): Promise<{ ok: true }> {
    if (MOCK) { await wait(400); return { ok: true }; }
    return request("/api/v1/reviews/", { method: "POST", body: JSON.stringify(payload) });
  },
  async login(email: string, _password: string): Promise<{ id: string; email: string; name: string }> {
    if (MOCK) { await wait(400); return { id: "u_" + email, email, name: email.split("@")[0] }; }
    return request("/api/v1/auth/login/", { method: "POST", body: JSON.stringify({ email, password: _password }) });
  },
  async register(email: string, _password: string, name: string): Promise<{ id: string; email: string; name: string }> {
    if (MOCK) { await wait(400); return { id: "u_" + email, email, name }; }
    return request("/api/v1/auth/register/", { method: "POST", body: JSON.stringify({ email, password: _password, name }) });
  },
};

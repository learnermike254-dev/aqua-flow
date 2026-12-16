export const DELIVERY_SLOTS = ["Morning", "Afternoon", "Evening"] as const;
export const PICKUP_SLOTS = [
  "Today · 2–4pm",
  "Today · 4–6pm",
  "Tomorrow · 9–11am",
  "Tomorrow · 2–4pm",
] as const;
export interface CheckoutDetails {
  itemCount: number;
  dropPointId: string;
  station?: { activated: boolean; dropPointIds: string[] };
  fulfillment: "delivery" | "pickup";
  address: string;
  slot: string;
  code: string;
}
export function checkoutError(input: CheckoutDetails): string | null {
  if (input.itemCount < 1) return "Add water to your cart first.";
  if (!input.dropPointId) return "Choose your delivery area.";
  if (!input.station?.activated || !input.station.dropPointIds.includes(input.dropPointId))
    return "Choose a station serving your area.";
  if (input.fulfillment === "delivery" && !input.address.trim())
    return "Enter your delivery address.";
  if (!input.slot.trim())
    return input.fulfillment === "pickup" ? "Choose a pickup time." : "Choose a delivery time.";
  if (input.code.trim().length < 6) return "Enter the full transaction reference.";
  return null;
}

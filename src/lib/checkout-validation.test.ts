import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkoutError, DELIVERY_SLOTS, type CheckoutDetails } from "./checkout-validation";
const valid: CheckoutDetails = {
  itemCount: 1,
  dropPointId: "westlands",
  station: { activated: true, dropPointIds: ["westlands"] },
  fulfillment: "delivery",
  address: "Westlands, apartment 2",
  slot: "Morning",
  code: "SKI7GH2X9K",
};
describe("checkout requirements", () => {
  test("delivery offers Morning, Afternoon and Evening", () =>
    assert.deepEqual(DELIVERY_SLOTS, ["Morning", "Afternoon", "Evening"]));
  test("a selected station must serve the selected location", () =>
    assert.equal(
      checkoutError({ ...valid, dropPointId: "karen" }),
      "Choose a station serving your area.",
    ));
  test("home delivery requires an entered address", () =>
    assert.equal(checkoutError({ ...valid, address: "  " }), "Enter your delivery address."));
  test("station pickup does not require a delivery address", () =>
    assert.equal(checkoutError({ ...valid, fulfillment: "pickup", address: "" }), null));
});

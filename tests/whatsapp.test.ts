import assert from "node:assert/strict";
import test from "node:test";
import { createWhatsAppUrl } from "../lib/whatsapp";

test("uses the owner-approved WhatsApp number and opening message", () => {
  assert.equal(
    createWhatsAppUrl(),
    "https://api.whatsapp.com/send?phone=923302748777&text=Hi!%20I%E2%80%99m%20interested%20in%20a%20property%20listed%20on%20Apna%20Islamabad%20Homes.%20Could%20you%20please%20share%20more%20details%3F%0A",
  );
});

test("encodes contextual WhatsApp messages safely", () => {
  const url = new URL(createWhatsAppUrl("Property ID: AIH-101\nPlease share details.")!);
  assert.equal(url.searchParams.get("phone"), "923302748777");
  assert.equal(url.searchParams.get("text"), "Property ID: AIH-101\nPlease share details.");
});

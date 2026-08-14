import assert from "node:assert/strict";
import test from "node:test";
import { formatArea, formatPropertyPrice, propertyTypeLabel } from "../lib/format";

test("formats Pakistani property prices in Lac and Crore", () => {
  assert.equal(formatPropertyPrice(25_000_000, "SALE"), "PKR 2.5 Crore");
  assert.equal(formatPropertyPrice(17_500_000, "SALE"), "PKR 1.75 Crore");
  assert.equal(formatPropertyPrice(7_500_000, "SALE"), "PKR 75 Lac");
  assert.equal(formatPropertyPrice(180_000, "RENT"), "PKR 1.8 Lac / month");
});

test("formats area units consistently", () => {
  assert.equal(formatArea(1, "KANAL"), "1 Kanal");
  assert.equal(formatArea(2350, "SQUARE_FEET"), "2,350 sq. ft.");
});

test("turns enum property types into readable labels", () => {
  assert.equal(propertyTypeLabel("FARMHOUSE"), "Farmhouse");
  assert.equal(propertyTypeLabel("COMMERCIAL"), "Commercial");
});

import assert from "node:assert/strict";
import test from "node:test";
import { searchProperties } from "../lib/search";

test("filters property searches by purpose and location", () => {
  const result = searchProperties({ location: "F-7" }, "RENT");
  assert.equal(result.total, 1);
  assert.equal(result.items[0]?.location, "F-7");
  assert.equal(result.items[0]?.purpose, "RENT");
});

test("sorts prices and keeps pagination bounded", () => {
  const result = searchProperties({ sort: "price-asc", page: "999" }, "SALE");
  assert.ok(result.items.length > 0);
  assert.equal(result.page, result.pages);
  for (let index = 1; index < result.items.length; index += 1) {
    assert.ok(result.items[index - 1]!.price <= result.items[index]!.price);
  }
});

test("finds a listing by property ID", () => {
  const result = searchProperties({ propertyId: "AIH-ISB-1038" });
  assert.equal(result.total, 1);
  assert.equal(result.items[0]?.slug, "contemporary-apartment-f-8-islamabad");
});

test("normalizes fractional pages to an integer and keeps them bounded", () => {
  const result = searchProperties({ page: "1.9" }, "SALE");
  assert.equal(result.page, 1);
});

test("filters area only when a unit makes the numeric range meaningful", () => {
  const result = searchProperties({ areaUnit: "MARLA", minArea: "10", maxArea: "10" });
  assert.ok(result.total > 0);
  assert.ok(result.items.every((property) => property.areaUnit === "MARLA" && property.area === 10));

  const withoutUnit = searchProperties({ minArea: "1000000" });
  assert.ok(withoutUnit.total > 0);
});

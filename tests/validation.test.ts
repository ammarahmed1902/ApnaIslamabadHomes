import assert from "node:assert/strict";
import test from "node:test";
import { contactSchema } from "../lib/validation/contact";
import { newsletterSchema } from "../lib/validation/newsletter";
import { propertySubmissionSchema } from "../lib/validation/property-submission";

test("accepts a valid contact enquiry and rejects the spam honeypot", () => {
  const base = {
    name: "Sana Iqbal",
    email: "sana@example.com",
    subject: "F-8 apartment search",
    message: "I am looking for a verified three-bedroom apartment in F-8.",
    website: "",
  };
  assert.equal(contactSchema.safeParse(base).success, true);
  assert.equal(contactSchema.safeParse({ ...base, website: "spam.example" }).success, false);
});

test("normalizes the public property submission aliases", () => {
  const result = propertySubmissionSchema.safeParse({
    purpose: "sale",
    type: "house",
    title: "Family home near a community park",
    description: "A maintained family house with bright rooms, practical parking, and clear access to local services.",
    price: 48_000_000,
    bedrooms: 4,
    bathrooms: 5,
    area: 10,
    areaUnit: "marla",
    location: "F-11",
    sector: "F-11/2",
    address: "F-11/2, Islamabad",
    name: "Sana Iqbal",
    phone: "+92 300 000 0000",
    email: "sana@example.com",
    consent: true,
    imageKeys: [],
  });
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.propertyType, "HOUSE");
    assert.equal(result.data.contactName, "Sana Iqbal");
  }
});

test("requires explicit newsletter consent", () => {
  assert.equal(
    newsletterSchema.safeParse({ email: "sana@example.com" }).success,
    false,
  );
  assert.equal(
    newsletterSchema.safeParse({
      email: "sana@example.com",
      consent: true,
    }).success,
    true,
  );
});

test("requires explicit property-submission accuracy confirmation", () => {
  const result = propertySubmissionSchema.safeParse({
    purpose: "sale",
    type: "house",
    title: "Family home near a community park",
    description:
      "A maintained family house with bright rooms, practical parking, and clear access to local services.",
    price: 48_000_000,
    area: 10,
    areaUnit: "marla",
    location: "F-11",
    name: "Sana Iqbal",
    phone: "+92 300 000 0000",
    email: "sana@example.com",
    imageKeys: [],
  });

  assert.equal(result.success, false);
});

import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";

import {
  createContactSubmission,
  createInquiry,
  subscribeToNewsletter,
} from "../lib/server/services/leads";

function createTestDatabase() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(`
    CREATE TABLE properties (
      id TEXT PRIMARY KEY,
      property_code TEXT UNIQUE NOT NULL,
      deleted_at TEXT
    );
    CREATE TABLE contact_submissions (
      id TEXT PRIMARY KEY,
      property_id TEXT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL,
      dedupe_key TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE inquiries (
      id TEXT PRIMARY KEY,
      property_id TEXT,
      project_id TEXT,
      agent_id TEXT,
      user_id TEXT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      message TEXT NOT NULL,
      source TEXT NOT NULL,
      status TEXT NOT NULL,
      dedupe_key TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE newsletter_subscribers (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      status TEXT NOT NULL,
      consented_at TEXT NOT NULL,
      unsubscribed_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const database = {
    prepare(query: string) {
      let bindings: unknown[] = [];
      const statement = {
        bind(...values: unknown[]) {
          bindings = values;
          return statement;
        },
        async first<T>() {
          return (sqlite.prepare(query).get(...(bindings as never[])) ?? null) as T | null;
        },
        async run<T>() {
          const result = sqlite.prepare(query).run(...(bindings as never[]));
          return {
            results: [] as T[],
            success: true,
            meta: { changes: Number(result.changes) },
          };
        },
        async all<T>() {
          const results = sqlite.prepare(query).all(...(bindings as never[])) as T[];
          return { results, success: true, meta: { changes: 0 } };
        },
        async raw<T>() {
          return sqlite.prepare(query).all(...(bindings as never[])) as T[];
        },
      };
      return statement;
    },
  } as unknown as D1Database;

  return { sqlite, database };
}

test("public property codes and UUIDs resolve to the canonical property UUID", async (t) => {
  const { sqlite, database } = createTestDatabase();
  t.after(() => sqlite.close());
  const propertyUuid = "00000000-0000-4000-8000-000000000101";
  sqlite
    .prepare("INSERT INTO properties (id, property_code) VALUES (?, ?)")
    .run(propertyUuid, "AIH-ISB-1042");

  await createContactSubmission(database, {
    propertyId: "AIH-ISB-1042",
    name: "Sana Iqbal",
    email: "sana@example.com",
    subject: "Property enquiry",
    message: "Please share the viewing schedule for this property.",
  });
  const contact = sqlite
    .prepare("SELECT property_id AS propertyId FROM contact_submissions")
    .get() as { propertyId: string };
  assert.equal(contact.propertyId, propertyUuid);

  await createInquiry(
    database,
    {
      propertyId: propertyUuid,
      name: "Sana Iqbal",
      phone: "+92 300 000 0000",
      email: "sana@example.com",
      message: "Please share the viewing schedule for this property.",
      source: "WEBSITE",
    },
    null,
  );
  const inquiry = sqlite
    .prepare("SELECT property_id AS propertyId FROM inquiries")
    .get() as { propertyId: string };
  assert.equal(inquiry.propertyId, propertyUuid);
});

test("newsletter signup never reactivates an opted-out address", async (t) => {
  const { sqlite, database } = createTestDatabase();
  t.after(() => sqlite.close());
  const optedOutAt = "2026-08-01T12:00:00.000Z";
  sqlite
    .prepare(
      `INSERT INTO newsletter_subscribers (
        id, email, name, status, consented_at, unsubscribed_at, created_at, updated_at
      ) VALUES (?, ?, ?, 'UNSUBSCRIBED', ?, ?, ?, ?)`,
    )
    .run(
      "subscriber-1",
      "opted-out@example.com",
      "Original name",
      "2026-07-01T12:00:00.000Z",
      optedOutAt,
      "2026-07-01T12:00:00.000Z",
      optedOutAt,
    );

  await subscribeToNewsletter(database, {
    email: "opted-out@example.com",
    name: "Changed name",
    consent: true,
  });

  const optedOut = sqlite
    .prepare(
      "SELECT name, status, unsubscribed_at AS unsubscribedAt FROM newsletter_subscribers WHERE email = ?",
    )
    .get("opted-out@example.com") as {
      name: string;
      status: string;
      unsubscribedAt: string;
    };
  assert.equal(optedOut.name, "Original name");
  assert.equal(optedOut.status, "UNSUBSCRIBED");
  assert.equal(optedOut.unsubscribedAt, optedOutAt);

  await subscribeToNewsletter(database, {
    email: "new-reader@example.com",
    consent: true,
  });
  const newSubscriber = sqlite
    .prepare("SELECT status FROM newsletter_subscribers WHERE email = ?")
    .get("new-reader@example.com") as { status: string };
  assert.equal(newSubscriber.status, "ACTIVE");
});

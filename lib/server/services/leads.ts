import type {
  ContactInput,
} from "@/lib/validation/contact";
import type {
  InquiryInput,
  InquiryUpdateInput,
} from "@/lib/validation/inquiry";
import type { NewsletterInput } from "@/lib/validation/newsletter";
import type { PropertySubmissionInput } from "@/lib/validation/property-submission";
import { ApiError } from "../errors";
import { makeDedupeKey } from "../security";

type PageOptions = {
  page: number;
  pageSize: number;
  status?: string;
};

async function existingReference(
  database: D1Database,
  table: "properties" | "projects" | "agents",
  id: string | undefined,
): Promise<string | null> {
  if (!id) return null;
  const row = await database
    .prepare(`SELECT id FROM ${table} WHERE id = ? AND deleted_at IS NULL`)
    .bind(id)
    .first<{ id: string }>();
  return row?.id ?? null;
}

export async function createInquiry(
  database: D1Database,
  input: InquiryInput,
  userId: string | null,
) {
  const [propertyId, projectId, agentId] = await Promise.all([
    existingReference(database, "properties", input.propertyId),
    existingReference(database, "projects", input.projectId),
    existingReference(database, "agents", input.agentId),
  ]);
  const dedupeKey = await makeDedupeKey("inquiry", [
    input.phone,
    input.email,
    input.message,
    propertyId,
    projectId,
  ]);
  const duplicate = await database
    .prepare("SELECT id FROM inquiries WHERE dedupe_key = ?")
    .bind(dedupeKey)
    .first<{ id: string }>();
  if (duplicate) return { id: duplicate.id, duplicate: true };

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  await database
    .prepare(
      `INSERT INTO inquiries (
        id, property_id, project_id, agent_id, user_id, name, phone, email,
        message, source, status, dedupe_key, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW', ?, ?, ?)`,
    )
    .bind(
      id,
      propertyId,
      projectId,
      agentId,
      userId,
      input.name,
      input.phone,
      input.email ?? null,
      input.message,
      input.source,
      dedupeKey,
      now,
      now,
    )
    .run();
  return { id, duplicate: false };
}

export async function listInquiries(
  database: D1Database,
  options: PageOptions,
) {
  const where = options.status ? "WHERE i.status = ? AND i.deleted_at IS NULL" : "WHERE i.deleted_at IS NULL";
  const bindings: unknown[] = options.status ? [options.status] : [];
  const offset = (options.page - 1) * options.pageSize;
  const rows = await database
    .prepare(
      `SELECT i.id, i.property_id AS propertyId, i.project_id AS projectId,
        i.agent_id AS agentId, i.name, i.phone, i.email, i.message, i.source,
        i.status, i.admin_note AS adminNote, i.created_at AS createdAt,
        i.updated_at AS updatedAt, p.title AS propertyTitle, pr.name AS projectName
       FROM inquiries i
       LEFT JOIN properties p ON p.id = i.property_id
       LEFT JOIN projects pr ON pr.id = i.project_id
       ${where}
       ORDER BY i.created_at DESC
       LIMIT ? OFFSET ?`,
    )
    .bind(...bindings, options.pageSize, offset)
    .all();
  const count = await database
    .prepare(`SELECT COUNT(*) AS total FROM inquiries i ${where}`)
    .bind(...bindings)
    .first<{ total: number }>();
  return { items: rows.results, total: count?.total ?? 0 };
}

export async function updateInquiry(
  database: D1Database,
  id: string,
  input: InquiryUpdateInput,
) {
  const fields: string[] = [];
  const values: unknown[] = [];
  if (input.status !== undefined) {
    fields.push("status = ?");
    values.push(input.status);
  }
  if (input.adminNote !== undefined) {
    fields.push("admin_note = ?");
    values.push(input.adminNote ?? null);
  }
  fields.push("updated_at = ?");
  values.push(new Date().toISOString(), id);
  const result = await database
    .prepare(
      `UPDATE inquiries SET ${fields.join(", ")} WHERE id = ? AND deleted_at IS NULL`,
    )
    .bind(...values)
    .run();
  if (!result.meta.changes) {
    throw new ApiError(404, "NOT_FOUND", "Inquiry not found.");
  }
}

export async function createContactSubmission(
  database: D1Database,
  input: ContactInput,
) {
  const propertyId = await existingReference(
    database,
    "properties",
    input.propertyId,
  );
  const dedupeKey = await makeDedupeKey("contact", [
    input.email,
    input.phone,
    input.subject,
    input.message,
  ]);
  const duplicate = await database
    .prepare("SELECT id FROM contact_submissions WHERE dedupe_key = ?")
    .bind(dedupeKey)
    .first<{ id: string }>();
  if (duplicate) return { id: duplicate.id, duplicate: true };

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  await database
    .prepare(
      `INSERT INTO contact_submissions (
        id, property_id, name, email, phone, subject, message, status,
        dedupe_key, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'NEW', ?, ?, ?)`,
    )
    .bind(
      id,
      propertyId,
      input.name,
      input.email,
      input.phone ?? null,
      input.subject,
      input.message,
      dedupeKey,
      now,
      now,
    )
    .run();
  return { id, duplicate: false };
}

export async function listContactSubmissions(
  database: D1Database,
  options: PageOptions,
) {
  const offset = (options.page - 1) * options.pageSize;
  const where = options.status ? "WHERE status = ?" : "";
  const bindings: unknown[] = options.status ? [options.status] : [];
  const rows = await database
    .prepare(
      `SELECT id, property_id AS propertyId, name, email, phone, subject,
        message, status, created_at AS createdAt, updated_at AS updatedAt
       FROM contact_submissions ${where}
       ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    )
    .bind(...bindings, options.pageSize, offset)
    .all();
  const count = await database
    .prepare(`SELECT COUNT(*) AS total FROM contact_submissions ${where}`)
    .bind(...bindings)
    .first<{ total: number }>();
  return { items: rows.results, total: count?.total ?? 0 };
}

export async function subscribeToNewsletter(
  database: D1Database,
  input: NewsletterInput,
) {
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  await database
    .prepare(
      `INSERT INTO newsletter_subscribers (
        id, email, name, status, consented_at, created_at, updated_at
      ) VALUES (?, ?, ?, 'ACTIVE', ?, ?, ?)
      ON CONFLICT(email) DO UPDATE SET
        name = COALESCE(excluded.name, newsletter_subscribers.name),
        status = 'ACTIVE', consented_at = excluded.consented_at,
        unsubscribed_at = NULL, updated_at = excluded.updated_at`,
    )
    .bind(id, input.email, input.name ?? null, now, now, now)
    .run();
  return database
    .prepare("SELECT id, email, status FROM newsletter_subscribers WHERE email = ?")
    .bind(input.email)
    .first();
}

export async function unsubscribeFromNewsletter(
  database: D1Database,
  email: string,
) {
  const now = new Date().toISOString();
  await database
    .prepare(
      `UPDATE newsletter_subscribers
       SET status = 'UNSUBSCRIBED', unsubscribed_at = ?, updated_at = ?
       WHERE email = ?`,
    )
    .bind(now, now, email)
    .run();
}

export async function listNewsletterSubscribers(
  database: D1Database,
  options: PageOptions,
) {
  const offset = (options.page - 1) * options.pageSize;
  const rows = await database
    .prepare(
      `SELECT id, email, name, status, consented_at AS consentedAt,
        unsubscribed_at AS unsubscribedAt
       FROM newsletter_subscribers
       ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    )
    .bind(options.pageSize, offset)
    .all();
  const count = await database
    .prepare("SELECT COUNT(*) AS total FROM newsletter_subscribers")
    .first<{ total: number }>();
  return { items: rows.results, total: count?.total ?? 0 };
}

export async function createPropertySubmission(
  database: D1Database,
  input: PropertySubmissionInput,
  userId: string | null,
) {
  const dedupeKey = await makeDedupeKey("property-submission", [
    input.contactPhone,
    input.contactEmail,
    input.location,
    input.title,
    String(input.price),
  ]);
  const duplicate = await database
    .prepare("SELECT id FROM property_submissions WHERE dedupe_key = ?")
    .bind(dedupeKey)
    .first<{ id: string }>();
  if (duplicate) return { id: duplicate.id, duplicate: true };

  if (input.imageKeys.length) {
    const placeholders = input.imageKeys.map(() => "?").join(", ");
    const currentTime = Math.floor(Date.now() / 1_000);
    const uploads = await database
      .prepare(
        `SELECT object_key AS objectKey FROM submission_uploads
         WHERE object_key IN (${placeholders})
           AND claimed_submission_id IS NULL AND expires_at > ?`,
      )
      .bind(...input.imageKeys, currentTime)
      .all<{ objectKey: string }>();
    if (uploads.results.length !== new Set(input.imageKeys).size) {
      throw new ApiError(
        422,
        "INVALID_UPLOADS",
        "One or more property images are no longer available. Please upload them again.",
      );
    }
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const statements = [
    database
      .prepare(
        `INSERT INTO property_submissions (
          id, user_id, purpose, property_type, title, description, price,
          bedrooms, bathrooms, area, area_unit, city, sector, location, address,
          contact_name, contact_phone, contact_email, status, dedupe_key,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
          'PENDING_REVIEW', ?, ?, ?)`,
      )
      .bind(
        id,
        userId,
        input.purpose,
        input.propertyType,
        input.title,
        input.description,
        input.price,
        input.bedrooms ?? null,
        input.bathrooms ?? null,
        input.area,
        input.areaUnit,
        input.city,
        input.sector ?? null,
        input.location,
        input.address ?? null,
        input.contactName,
        input.contactPhone,
        input.contactEmail ?? null,
        dedupeKey,
        now,
        now,
      ),
    ...input.imageKeys.map((objectKey) =>
      database
        .prepare(
          `UPDATE submission_uploads SET claimed_submission_id = ?
           WHERE object_key = ? AND claimed_submission_id IS NULL`,
        )
        .bind(id, objectKey),
    ),
  ];
  await database.batch(statements);
  return { id, duplicate: false };
}

export async function listPropertySubmissions(
  database: D1Database,
  options: PageOptions,
) {
  const offset = (options.page - 1) * options.pageSize;
  const where = options.status ? "WHERE status = ?" : "";
  const bindings: unknown[] = options.status ? [options.status] : [];
  const rows = await database
    .prepare(
      `SELECT id, purpose, property_type AS propertyType, title, price,
        bedrooms, bathrooms, area, area_unit AS areaUnit, city, sector,
        location, contact_name AS contactName, contact_phone AS contactPhone,
        contact_email AS contactEmail, status, review_note AS reviewNote,
        created_at AS createdAt, updated_at AS updatedAt,
        (SELECT GROUP_CONCAT(object_key, CHAR(31)) FROM submission_uploads
         WHERE claimed_submission_id = property_submissions.id) AS imageKeysValue
       FROM property_submissions ${where}
       ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    )
    .bind(...bindings, options.pageSize, offset)
    .all<Record<string, unknown> & { imageKeysValue: string | null }>();
  const count = await database
    .prepare(`SELECT COUNT(*) AS total FROM property_submissions ${where}`)
    .bind(...bindings)
    .first<{ total: number }>();
  return {
    items: rows.results.map(({ imageKeysValue, ...row }) => {
      const imageKeys = imageKeysValue ? imageKeysValue.split(String.fromCharCode(31)) : [];
      return {
        ...row,
        imageKeys,
        imageUrls: imageKeys.map(
          (key) => `/api/property-submissions/media?key=${encodeURIComponent(key)}`,
        ),
      };
    }),
    total: count?.total ?? 0,
  };
}

export async function reviewPropertySubmission(
  database: D1Database,
  id: string,
  reviewerId: string,
  input: { status: "APPROVED" | "REJECTED" | "CONVERTED"; reviewNote?: string },
) {
  const now = new Date().toISOString();
  const result = await database
    .prepare(
      `UPDATE property_submissions SET status = ?, review_note = ?,
       reviewed_by = ?, reviewed_at = ?, updated_at = ? WHERE id = ?`,
    )
    .bind(input.status, input.reviewNote ?? null, reviewerId, now, now, id)
    .run();
  if (!result.meta.changes) {
    throw new ApiError(404, "NOT_FOUND", "Property submission not found.");
  }
}

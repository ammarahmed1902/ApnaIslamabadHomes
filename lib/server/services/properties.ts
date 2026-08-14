import type {
  AdminPropertyListQuery,
  PropertyCreateInput,
  PropertyPatchInput,
} from "@/lib/validation/property";
import { ApiError } from "../errors";

const propertySelect = `
  p.id,
  p.property_code AS propertyCode,
  p.title,
  p.slug,
  p.short_description AS shortDescription,
  p.description,
  p.purpose,
  p.property_type AS propertyType,
  p.status,
  p.price,
  p.currency,
  p.bedrooms,
  p.bathrooms,
  p.area,
  p.area_unit AS areaUnit,
  p.city,
  p.sector,
  p.location,
  p.address,
  p.latitude,
  p.longitude,
  p.featured,
  p.verified,
  p.premium,
  p.furnishing_status AS furnishingStatus,
  p.year_built AS yearBuilt,
  p.agent_id AS agentId,
  p.project_id AS projectId,
  p.seo_title AS seoTitle,
  p.seo_description AS seoDescription,
  p.published_at AS publishedAt,
  p.created_at AS createdAt,
  p.updated_at AS updatedAt,
  p.deleted_at AS deletedAt`;

const scalarColumnMap: Record<string, string> = {
  propertyCode: "property_code",
  title: "title",
  slug: "slug",
  shortDescription: "short_description",
  description: "description",
  purpose: "purpose",
  propertyType: "property_type",
  status: "status",
  price: "price",
  currency: "currency",
  bedrooms: "bedrooms",
  bathrooms: "bathrooms",
  area: "area",
  areaUnit: "area_unit",
  city: "city",
  sector: "sector",
  location: "location",
  address: "address",
  latitude: "latitude",
  longitude: "longitude",
  featured: "featured",
  verified: "verified",
  premium: "premium",
  furnishingStatus: "furnishing_status",
  yearBuilt: "year_built",
  agentId: "agent_id",
  projectId: "project_id",
  seoTitle: "seo_title",
  seoDescription: "seo_description",
};

function uniqueLabels(values: readonly string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function generatePropertyCode(): string {
  const time = Date.now().toString(36).toUpperCase();
  const suffix = crypto.randomUUID().slice(0, 4).toUpperCase();
  return `AIH-${time}-${suffix}`;
}

function sqlValue(value: unknown): unknown {
  return typeof value === "boolean" ? (value ? 1 : 0) : value;
}

async function assertMediaAvailable(
  database: D1Database,
  mediaIds: readonly string[],
): Promise<void> {
  const uniqueIds = [...new Set(mediaIds)];
  if (!uniqueIds.length) return;
  const placeholders = uniqueIds.map(() => "?").join(", ");
  const count = await database
    .prepare(
      `SELECT COUNT(*) AS total FROM media
       WHERE id IN (${placeholders}) AND deleted_at IS NULL`,
    )
    .bind(...uniqueIds)
    .first<{ total: number }>();
  if ((count?.total ?? 0) !== uniqueIds.length) {
    throw new ApiError(
      422,
      "INVALID_MEDIA",
      "One or more selected images are unavailable.",
    );
  }
}

export async function getAdminProperty(
  database: D1Database,
  id: string,
) {
  const property = await database
    .prepare(`SELECT ${propertySelect} FROM properties p WHERE p.id = ?`)
    .bind(id)
    .first<Record<string, unknown>>();
  if (!property) {
    throw new ApiError(404, "NOT_FOUND", "Property not found.");
  }

  const [features, amenities, mediaRows] = await Promise.all([
    database
      .prepare(
        "SELECT label FROM property_features WHERE property_id = ? ORDER BY id",
      )
      .bind(id)
      .all<{ label: string }>(),
    database
      .prepare(
        "SELECT label FROM property_amenities WHERE property_id = ? ORDER BY id",
      )
      .bind(id)
      .all<{ label: string }>(),
    database
      .prepare(
        `SELECT m.id, m.original_name AS originalName, m.content_type AS contentType,
          m.alt_text AS altText, pm.position
         FROM property_media pm
         JOIN media m ON m.id = pm.media_id
         WHERE pm.property_id = ? AND m.deleted_at IS NULL
         ORDER BY pm.position`,
      )
      .bind(id)
      .all<Record<string, unknown>>(),
  ]);

  return {
    ...property,
    featured: Boolean(property.featured),
    verified: Boolean(property.verified),
    premium: Boolean(property.premium),
    features: features.results.map((row) => row.label),
    amenities: amenities.results.map((row) => row.label),
    media: mediaRows.results.map((row) => ({
      ...row,
      url: `/api/media/${row.id}`,
    })),
  };
}

export async function listAdminProperties(
  database: D1Database,
  query: AdminPropertyListQuery,
) {
  const predicates = ["1 = 1"];
  const bindings: unknown[] = [];
  if (query.status) {
    predicates.push("p.status = ?");
    bindings.push(query.status);
  }
  if (query.purpose) {
    predicates.push("p.purpose = ?");
    bindings.push(query.purpose);
  }
  if (query.propertyType) {
    predicates.push("p.property_type = ?");
    bindings.push(query.propertyType);
  }
  if (query.search) {
    const term = `%${query.search.replace(/[\\%_]/g, "\\$&")}%`;
    predicates.push(
      `(p.title LIKE ? ESCAPE '\\' OR p.property_code LIKE ? ESCAPE '\\'
        OR p.location LIKE ? ESCAPE '\\' OR p.sector LIKE ? ESCAPE '\\')`,
    );
    bindings.push(term, term, term, term);
  }
  const orderBy = {
    NEWEST: "p.created_at DESC",
    OLDEST: "p.created_at ASC",
    PRICE_ASC: "p.price ASC",
    PRICE_DESC: "p.price DESC",
  }[query.sort];
  const where = predicates.join(" AND ");
  const offset = (query.page - 1) * query.pageSize;
  const rows = await database
    .prepare(
      `SELECT ${propertySelect},
        (SELECT m.id FROM property_media pm JOIN media m ON m.id = pm.media_id
         WHERE pm.property_id = p.id AND m.deleted_at IS NULL
         ORDER BY pm.position LIMIT 1) AS coverMediaId
       FROM properties p WHERE ${where}
       ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
    )
    .bind(...bindings, query.pageSize, offset)
    .all<Record<string, unknown>>();
  const count = await database
    .prepare(`SELECT COUNT(*) AS total FROM properties p WHERE ${where}`)
    .bind(...bindings)
    .first<{ total: number }>();

  return {
    items: rows.results.map((row) => ({
      ...row,
      featured: Boolean(row.featured),
      verified: Boolean(row.verified),
      premium: Boolean(row.premium),
      coverImageUrl: row.coverMediaId ? `/api/media/${row.coverMediaId}` : null,
    })),
    page: query.page,
    pageSize: query.pageSize,
    total: count?.total ?? 0,
  };
}

export async function createProperty(
  database: D1Database,
  input: PropertyCreateInput,
  actorId: string,
) {
  await assertMediaAvailable(database, input.mediaIds);
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const features = uniqueLabels(input.features);
  const amenities = uniqueLabels(input.amenities);
  const mediaIds = [...new Set(input.mediaIds)];
  const statements = [
    database
      .prepare(
        `INSERT INTO properties (
          id, property_code, title, slug, short_description, description,
          purpose, property_type, status, price, currency, bedrooms, bathrooms,
          area, area_unit, city, sector, location, address, latitude, longitude,
          featured, verified, premium, furnishing_status, year_built, agent_id,
          project_id, seo_title, seo_description, created_by, updated_by,
          published_at, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        id,
        input.propertyCode ?? generatePropertyCode(),
        input.title,
        input.slug,
        input.shortDescription ?? null,
        input.description,
        input.purpose,
        input.propertyType,
        input.status,
        input.price,
        input.currency,
        input.bedrooms ?? null,
        input.bathrooms ?? null,
        input.area,
        input.areaUnit,
        input.city,
        input.sector ?? null,
        input.location,
        input.address ?? null,
        input.latitude ?? null,
        input.longitude ?? null,
        input.featured ? 1 : 0,
        input.verified ? 1 : 0,
        input.premium ? 1 : 0,
        input.furnishingStatus ?? null,
        input.yearBuilt ?? null,
        input.agentId,
        input.projectId,
        input.seoTitle ?? null,
        input.seoDescription ?? null,
        actorId,
        actorId,
        input.status === "PUBLISHED" ? now : null,
        now,
        now,
      ),
    ...features.map((label) =>
      database
        .prepare(
          "INSERT INTO property_features (property_id, label) VALUES (?, ?)",
        )
        .bind(id, label),
    ),
    ...amenities.map((label) =>
      database
        .prepare(
          "INSERT INTO property_amenities (property_id, label) VALUES (?, ?)",
        )
        .bind(id, label),
    ),
    ...mediaIds.map((mediaId, position) =>
      database
        .prepare(
          "INSERT INTO property_media (property_id, media_id, position) VALUES (?, ?, ?)",
        )
        .bind(id, mediaId, position),
    ),
  ];
  if (input.status === "PUBLISHED" && mediaIds.length) {
    const placeholders = mediaIds.map(() => "?").join(", ");
    statements.push(
      database
        .prepare(`UPDATE media SET visibility = 'PUBLIC' WHERE id IN (${placeholders})`)
        .bind(...mediaIds),
    );
  }
  await database.batch(statements);
  return getAdminProperty(database, id);
}

export async function updateProperty(
  database: D1Database,
  id: string,
  input: PropertyPatchInput,
  actorId: string,
) {
  const exists = await database
    .prepare("SELECT id, status FROM properties WHERE id = ?")
    .bind(id)
    .first<{ id: string; status: string }>();
  if (!exists) throw new ApiError(404, "NOT_FOUND", "Property not found.");
  if (input.mediaIds) await assertMediaAvailable(database, input.mediaIds);

  const assignments: string[] = [];
  const values: unknown[] = [];
  for (const [key, column] of Object.entries(scalarColumnMap)) {
    if (!(key in input)) continue;
    assignments.push(`${column} = ?`);
    values.push(sqlValue((input as Record<string, unknown>)[key] ?? null));
  }
  const now = new Date().toISOString();
  if (input.status === "PUBLISHED") {
    assignments.push("published_at = COALESCE(published_at, ?)");
    values.push(now);
  }
  assignments.push("updated_by = ?", "updated_at = ?");
  values.push(actorId, now, id);

  const statements = [
    database
      .prepare(`UPDATE properties SET ${assignments.join(", ")} WHERE id = ?`)
      .bind(...values),
  ];
  if (input.features !== undefined) {
    statements.push(
      database.prepare("DELETE FROM property_features WHERE property_id = ?").bind(id),
      ...uniqueLabels(input.features).map((label) =>
        database
          .prepare(
            "INSERT INTO property_features (property_id, label) VALUES (?, ?)",
          )
          .bind(id, label),
      ),
    );
  }
  if (input.amenities !== undefined) {
    statements.push(
      database.prepare("DELETE FROM property_amenities WHERE property_id = ?").bind(id),
      ...uniqueLabels(input.amenities).map((label) =>
        database
          .prepare(
            "INSERT INTO property_amenities (property_id, label) VALUES (?, ?)",
          )
          .bind(id, label),
      ),
    );
  }
  if (input.mediaIds !== undefined) {
    statements.push(
      database.prepare("DELETE FROM property_media WHERE property_id = ?").bind(id),
      ...[...new Set(input.mediaIds)].map((mediaId, position) =>
        database
          .prepare(
            "INSERT INTO property_media (property_id, media_id, position) VALUES (?, ?, ?)",
          )
          .bind(id, mediaId, position),
      ),
    );
  }
  const resultingPublished =
    input.status === "PUBLISHED" ||
    (input.status === undefined && exists.status === "PUBLISHED");
  if (resultingPublished) {
    statements.push(
      database
        .prepare(
          `UPDATE media SET visibility = 'PUBLIC'
           WHERE id IN (SELECT media_id FROM property_media WHERE property_id = ?)`,
        )
        .bind(id),
    );
  }
  await database.batch(statements);
  return getAdminProperty(database, id);
}

export async function archiveProperty(
  database: D1Database,
  id: string,
  actorId: string,
) {
  const now = new Date().toISOString();
  const result = await database
    .prepare(
      `UPDATE properties SET status = 'ARCHIVED', deleted_at = ?,
       updated_at = ?, updated_by = ? WHERE id = ? AND deleted_at IS NULL`,
    )
    .bind(now, now, actorId, id)
    .run();
  if (!result.meta.changes) {
    throw new ApiError(404, "NOT_FOUND", "Property not found.");
  }
}

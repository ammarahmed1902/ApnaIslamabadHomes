import { ApiError } from "../errors";

export async function listFavorites(database: D1Database, userId: string) {
  const rows = await database
    .prepare(
      `SELECT p.id, p.property_code AS propertyCode, p.slug, p.title, p.price,
        p.currency, p.purpose, p.property_type AS propertyType, p.bedrooms,
        p.bathrooms, p.area, p.area_unit AS areaUnit, p.location, p.sector,
        f.created_at AS savedAt,
        (SELECT m.id FROM property_media pm JOIN media m ON m.id = pm.media_id
         WHERE pm.property_id = p.id AND m.deleted_at IS NULL
         ORDER BY pm.position LIMIT 1) AS coverMediaId
       FROM favorites f
       JOIN properties p ON p.id = f.property_id
       WHERE f.user_id = ? AND p.deleted_at IS NULL
       ORDER BY f.created_at DESC`,
    )
    .bind(userId)
    .all<Record<string, unknown>>();
  return rows.results.map((row) => ({
    ...row,
    coverImageUrl: row.coverMediaId ? `/api/media/${row.coverMediaId}` : null,
  }));
}

export async function addFavorite(
  database: D1Database,
  userId: string,
  propertyId: string,
) {
  const result = await database
    .prepare(
      `INSERT OR IGNORE INTO favorites (user_id, property_id)
       SELECT ?, id FROM properties
       WHERE id = ? AND status NOT IN ('DRAFT', 'ARCHIVED') AND deleted_at IS NULL`,
    )
    .bind(userId, propertyId)
    .run();
  if (!result.meta.changes) {
    const exists = await database
      .prepare(
        "SELECT 1 AS present FROM favorites WHERE user_id = ? AND property_id = ?",
      )
      .bind(userId, propertyId)
      .first();
    if (!exists) {
      throw new ApiError(404, "NOT_FOUND", "Property not found.");
    }
  }
}

export async function removeFavorite(
  database: D1Database,
  userId: string,
  propertyId: string,
) {
  await database
    .prepare("DELETE FROM favorites WHERE user_id = ? AND property_id = ?")
    .bind(userId, propertyId)
    .run();
}

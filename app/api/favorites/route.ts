import { parseJson, success } from "@/lib/server/api";
import { requireUser } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { requireSameOrigin } from "@/lib/server/security";
import {
  addFavorite,
  listFavorites,
} from "@/lib/server/services/favorites";
import { favoriteSchema } from "@/lib/validation/favorite";

export async function GET(request: Request) {
  try {
    const database = await getDatabase();
    const user = await requireUser(request, database);
    const favorites = await listFavorites(database, user.id);
    return success({ favorites });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const user = await requireUser(request, database);
    const input = await parseJson(request, favoriteSchema);
    await addFavorite(database, user.id, input.propertyId);
    return success({}, { status: 201, message: "Property saved." });
  } catch (error) {
    return errorResponse(error);
  }
}

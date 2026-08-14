import { success } from "@/lib/server/api";
import { requireUser } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { requireSameOrigin } from "@/lib/server/security";
import { removeFavorite } from "@/lib/server/services/favorites";
import { idSchema } from "@/lib/validation/common";

type Context = { params: Promise<{ propertyId: string }> };

export async function DELETE(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const user = await requireUser(request, database);
    const { propertyId: rawPropertyId } = await context.params;
    const propertyId = idSchema.parse(rawPropertyId);
    await removeFavorite(database, user.id, propertyId);
    return success({}, { message: "Property removed from saved listings." });
  } catch (error) {
    return errorResponse(error);
  }
}

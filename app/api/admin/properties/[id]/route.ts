import { parseJson, success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { requireSameOrigin } from "@/lib/server/security";
import {
  archiveProperty,
  getAdminProperty,
  updateProperty,
} from "@/lib/server/services/properties";
import { idSchema } from "@/lib/validation/common";
import { propertyPatchSchema } from "@/lib/validation/property";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: Context) {
  try {
    const database = await getDatabase();
    await requireRoles(request, database, ADMIN_ROLES);
    const { id: rawId } = await context.params;
    const id = idSchema.parse(rawId);
    const property = await getAdminProperty(database, id);
    return success({ property });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const actor = await requireRoles(request, database, ADMIN_ROLES);
    const { id: rawId } = await context.params;
    const id = idSchema.parse(rawId);
    const input = await parseJson(request, propertyPatchSchema);
    const property = await updateProperty(database, id, input, actor.id);
    return success({ property }, { message: "Property updated." });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const actor = await requireRoles(request, database, ADMIN_ROLES);
    const { id: rawId } = await context.params;
    const id = idSchema.parse(rawId);
    await archiveProperty(database, id, actor.id);
    return success({}, { message: "Property archived." });
  } catch (error) {
    return errorResponse(error);
  }
}

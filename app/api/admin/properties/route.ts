import { parseJson, parseQuery, success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { requireSameOrigin } from "@/lib/server/security";
import {
  createProperty,
  listAdminProperties,
} from "@/lib/server/services/properties";
import {
  adminPropertyListQuerySchema,
  propertyCreateSchema,
} from "@/lib/validation/property";

export async function GET(request: Request) {
  try {
    const database = await getDatabase();
    await requireRoles(request, database, ADMIN_ROLES);
    const query = parseQuery(request, adminPropertyListQuerySchema);
    const result = await listAdminProperties(database, query);
    return success(result);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const actor = await requireRoles(request, database, ADMIN_ROLES);
    const input = await parseJson(request, propertyCreateSchema);
    const property = await createProperty(database, input, actor.id);
    return success(
      { property },
      { status: 201, message: "Property created." },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

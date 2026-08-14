import { parseJson, success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { requireSameOrigin } from "@/lib/server/security";
import { updateInquiry } from "@/lib/server/services/leads";
import { idSchema } from "@/lib/validation/common";
import { inquiryUpdateSchema } from "@/lib/validation/inquiry";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    await requireRoles(request, database, ADMIN_ROLES);
    const { id: rawId } = await context.params;
    const id = idSchema.parse(rawId);
    const input = await parseJson(request, inquiryUpdateSchema);
    await updateInquiry(database, id, input);
    return success({}, { message: "Inquiry updated." });
  } catch (error) {
    return errorResponse(error);
  }
}

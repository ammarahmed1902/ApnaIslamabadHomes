import { parseJson, success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { requireSameOrigin } from "@/lib/server/security";
import { reviewPropertySubmission } from "@/lib/server/services/leads";
import { idSchema } from "@/lib/validation/common";
import { propertySubmissionReviewSchema } from "@/lib/validation/property-submission";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const actor = await requireRoles(request, database, ADMIN_ROLES);
    const { id: rawId } = await context.params;
    const id = idSchema.parse(rawId);
    const input = await parseJson(request, propertySubmissionReviewSchema);
    await reviewPropertySubmission(database, id, actor.id, input);
    return success({}, { message: "Property submission updated." });
  } catch (error) {
    return errorResponse(error);
  }
}

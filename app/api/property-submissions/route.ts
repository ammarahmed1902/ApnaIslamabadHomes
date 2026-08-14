import { z } from "zod";
import { parseJson, parseQuery, success } from "@/lib/server/api";
import { ADMIN_ROLES, optionalUser, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { enforceRateLimit } from "@/lib/server/security";
import {
  createPropertySubmission,
  listPropertySubmissions,
} from "@/lib/server/services/leads";
import { propertySubmissionSchema } from "@/lib/validation/property-submission";

const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  status: z
    .enum(["PENDING_REVIEW", "APPROVED", "REJECTED", "CONVERTED"])
    .optional(),
});

export async function POST(request: Request) {
  try {
    const database = await getDatabase();
    await enforceRateLimit(database, request, "property-submission", 4, 60 * 60);
    const input = await parseJson(request, propertySubmissionSchema);
    const user = await optionalUser(request, database);
    const result = await createPropertySubmission(
      database,
      input,
      user?.id ?? null,
    );
    return success(
      { submissionId: result.id, duplicate: result.duplicate },
      {
        status: result.duplicate ? 200 : 201,
        message: result.duplicate
          ? "We already received this listing for review."
          : "Your property has been submitted for review.",
      },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function GET(request: Request) {
  try {
    const database = await getDatabase();
    await requireRoles(request, database, ADMIN_ROLES);
    const query = parseQuery(request, listQuerySchema);
    const result = await listPropertySubmissions(database, query);
    return success({ ...result, page: query.page, pageSize: query.pageSize });
  } catch (error) {
    return errorResponse(error);
  }
}

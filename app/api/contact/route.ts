import { z } from "zod";
import { parseJson, parseQuery, success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { enforceRateLimit } from "@/lib/server/security";
import {
  createContactSubmission,
  listContactSubmissions,
} from "@/lib/server/services/leads";
import { contactSchema } from "@/lib/validation/contact";

const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  status: z.enum(["NEW", "IN_PROGRESS", "RESOLVED", "SPAM"]).optional(),
});

export async function POST(request: Request) {
  try {
    const database = await getDatabase();
    await enforceRateLimit(database, request, "contact", 6, 10 * 60);
    const input = await parseJson(request, contactSchema);
    const result = await createContactSubmission(database, input);
    return success(
      { submissionId: result.id, duplicate: result.duplicate },
      {
        status: result.duplicate ? 200 : 201,
        message: result.duplicate
          ? "We already received your message and will reply soon."
          : "Thanks for contacting us. We will reply shortly.",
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
    const result = await listContactSubmissions(database, query);
    return success({ ...result, page: query.page, pageSize: query.pageSize });
  } catch (error) {
    return errorResponse(error);
  }
}

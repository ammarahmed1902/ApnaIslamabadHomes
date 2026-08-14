import { z } from "zod";
import { inquiryStatuses } from "@/db/schema";
import { parseJson, parseQuery, success } from "@/lib/server/api";
import { ADMIN_ROLES, optionalUser, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { enforceRateLimit } from "@/lib/server/security";
import {
  createInquiry,
  listInquiries,
} from "@/lib/server/services/leads";
import { inquirySchema } from "@/lib/validation/inquiry";

const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  status: z.enum(inquiryStatuses).optional(),
});

export async function POST(request: Request) {
  try {
    const database = await getDatabase();
    await enforceRateLimit(database, request, "inquiry", 8, 10 * 60);
    const input = await parseJson(request, inquirySchema);
    const user = await optionalUser(request, database);
    const result = await createInquiry(database, input, user?.id ?? null);
    return success(
      { inquiryId: result.id, duplicate: result.duplicate },
      {
        status: result.duplicate ? 200 : 201,
        message: result.duplicate
          ? "We already received this inquiry and will be in touch soon."
          : "Thank you. Your inquiry has been received.",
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
    const result = await listInquiries(database, query);
    return success({ ...result, page: query.page, pageSize: query.pageSize });
  } catch (error) {
    return errorResponse(error);
  }
}

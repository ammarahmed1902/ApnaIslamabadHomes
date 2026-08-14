import { z } from "zod";
import { parseJson, parseQuery, success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { enforceRateLimit } from "@/lib/server/security";
import {
  listNewsletterSubscribers,
  subscribeToNewsletter,
} from "@/lib/server/services/leads";
import { newsletterSchema } from "@/lib/validation/newsletter";

const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export async function POST(request: Request) {
  try {
    const database = await getDatabase();
    await enforceRateLimit(database, request, "newsletter", 10, 10 * 60);
    const input = await parseJson(request, newsletterSchema);
    await subscribeToNewsletter(database, input);
    return success(
      {},
      {
        status: 202,
        message: "If this address is eligible, your subscription request has been recorded.",
      },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export function DELETE() {
  return Response.json(
    {
      error: "Use the secure unsubscribe link in a newsletter message or contact us for help.",
      code: "UNSUBSCRIBE_TOKEN_REQUIRED",
    },
    {
      status: 405,
      headers: { Allow: "GET, POST" },
    },
  );
}

export async function GET(request: Request) {
  try {
    const database = await getDatabase();
    await requireRoles(request, database, ADMIN_ROLES);
    const query = parseQuery(request, listQuerySchema);
    const result = await listNewsletterSubscribers(database, query);
    return success({ ...result, page: query.page, pageSize: query.pageSize });
  } catch (error) {
    return errorResponse(error);
  }
}

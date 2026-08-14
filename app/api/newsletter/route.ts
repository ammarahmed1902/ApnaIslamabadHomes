import { z } from "zod";
import { parseJson, parseQuery, success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/errors";
import { enforceRateLimit } from "@/lib/server/security";
import {
  listNewsletterSubscribers,
  subscribeToNewsletter,
  unsubscribeFromNewsletter,
} from "@/lib/server/services/leads";
import {
  newsletterSchema,
  newsletterUnsubscribeSchema,
} from "@/lib/validation/newsletter";

const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export async function POST(request: Request) {
  try {
    const database = await getDatabase();
    await enforceRateLimit(database, request, "newsletter", 10, 10 * 60);
    const input = await parseJson(request, newsletterSchema);
    const subscriber = await subscribeToNewsletter(database, input);
    return success(
      { subscriber },
      { status: 201, message: "You are subscribed to Islamabad property updates." },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const database = await getDatabase();
    await enforceRateLimit(database, request, "newsletter-unsubscribe", 10, 10 * 60);
    const input = await parseJson(request, newsletterUnsubscribeSchema);
    await unsubscribeFromNewsletter(database, input.email);
    return success({}, { message: "You have been unsubscribed." });
  } catch (error) {
    return errorResponse(error);
  }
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

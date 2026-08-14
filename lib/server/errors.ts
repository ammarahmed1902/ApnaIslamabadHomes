import { ZodError } from "zod";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function databaseMessage(error: Error): ApiError | null {
  const combined = `${error.message}\n${
    error.cause instanceof Error ? error.cause.message : ""
  }`;
  if (
    combined.includes("D1_BINDING_UNAVAILABLE") ||
    combined.includes("no such table")
  ) {
    return new ApiError(
      503,
      "DATABASE_UNAVAILABLE",
      "The service is temporarily unavailable. Please try again shortly.",
    );
  }
  if (combined.includes("R2_BINDING_UNAVAILABLE")) {
    return new ApiError(
      503,
      "STORAGE_UNAVAILABLE",
      "File storage is temporarily unavailable. Please try again shortly.",
    );
  }
  if (combined.includes("UNIQUE constraint failed")) {
    return new ApiError(
      409,
      "CONFLICT",
      "A record with these details already exists.",
    );
  }
  if (combined.includes("FOREIGN KEY constraint failed")) {
    return new ApiError(
      400,
      "INVALID_REFERENCE",
      "One of the selected records is no longer available.",
    );
  }
  return null;
}

export function errorResponse(error: unknown): Response {
  let apiError: ApiError;
  if (error instanceof ApiError) {
    apiError = error;
  } else if (error instanceof ZodError) {
    apiError = new ApiError(
      422,
      "VALIDATION_ERROR",
      "Please correct the highlighted fields.",
      error.flatten().fieldErrors,
    );
  } else if (error instanceof Error) {
    apiError =
      databaseMessage(error) ??
      new ApiError(
        500,
        "INTERNAL_ERROR",
        "Something went wrong. Please try again.",
      );
    if (apiError.status === 500) console.error(error);
  } else {
    apiError = new ApiError(
      500,
      "INTERNAL_ERROR",
      "Something went wrong. Please try again.",
    );
  }

  return Response.json(
    {
      error: apiError.message,
      code: apiError.code,
      ...(apiError.details ? { fields: apiError.details } : {}),
    },
    { status: apiError.status },
  );
}

import {
  HttpError,
  InternalServerError,
  Logger,
} from "@christophergerardy778/common";
import type { ErrorHandler } from "hono";

export const httpErrorHandler: ErrorHandler = (error, context) => {
  Logger.error(error);

  if (error instanceof HttpError) {
    return context.json(error, error.status);
  }

  const serverError = InternalServerError.of();

  return context.json(serverError, serverError.status);
};

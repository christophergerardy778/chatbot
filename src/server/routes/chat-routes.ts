import { addChatInputSchema } from "@christophergerardy778/common";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { type DependencyContainer } from "tsyringe";

import type { AddChatController } from "../controllers/add-chat.controller.ts";
import { AddChatControllerToken } from "../di/tokens.ts";
import { requireUserId } from "../middlewares/require-user-id.ts";
import { validationErrorHandler } from "../middlewares/validation-error-handler.ts";

export const createChatRouter = (container: DependencyContainer) => {
  const router = new Hono();

  const createChatController: AddChatController = container.resolve(
    AddChatControllerToken
  );

  router.post(
    "/create",
    requireUserId,
    zValidator("json", addChatInputSchema, validationErrorHandler),
    (context) => createChatController.send(context)
  );

  return router;
};

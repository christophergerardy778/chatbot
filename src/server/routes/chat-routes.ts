import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { type DependencyContainer } from "tsyringe";
import { addChatInputSchema } from "@christophergerardy778/common";
import { validationErrorHandler } from "../middlewares/validation-error-handler.ts";
import { AddChatControllerToken } from "../di/tokens.ts";
import type { AddChatController } from "../controllers/add-chat.controller.ts";

export const createChatRouter = (container: DependencyContainer) => {
  const router = new Hono();

  const createChatController: AddChatController = container.resolve(
    AddChatControllerToken
  );

  router.post(
    "/create",
    zValidator("json", addChatInputSchema, validationErrorHandler),
    (context) => createChatController.send(context)
  );

  return router;
};

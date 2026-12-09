import {
  addChatInputSchema,
  getUserChatsInputSchema,
} from "@christophergerardy778/common";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import type { DependencyContainer } from "tsyringe";

import type { AddChatController } from "../controllers/add-chat.controller.ts";
import type { GetUserChatsController } from "../controllers/get-user-chats.controller.ts";
import {
  AddChatControllerToken,
  GetUserChatsControllerToken,
} from "../di/tokens.ts";
import { parseChatCursor } from "../middlewares/parse-chat-cursor.ts";
import { requireUserId } from "../middlewares/require-user-id.ts";
import { validationErrorHandler } from "../middlewares/validation-error-handler.ts";

export const createChatRouter = (container: DependencyContainer) => {
  const router = new Hono();

  const createChatController: AddChatController = container.resolve(
    AddChatControllerToken
  );

  const getUserChats: GetUserChatsController = container.resolve(
    GetUserChatsControllerToken
  );

  router.post(
    "/create",
    requireUserId,
    zValidator("json", addChatInputSchema, validationErrorHandler),
    (context) => createChatController.send(context)
  );

  router.get(
    "/list",
    requireUserId,
    zValidator("query", getUserChatsInputSchema, validationErrorHandler),
    parseChatCursor,
    (context) => getUserChats.send(context)
  );

  return router;
};

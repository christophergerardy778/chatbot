import { isUndefined } from "@christophergerardy778/common";
import { createMiddleware } from "hono/factory";

import { ChatCursor } from "../../core/chat/app/get-user-chats/chat-cursor.ts";

import { chatCursorPayloadSchema } from "../schemas/chat-cursor.schema.ts";

export const parseChatCursor = createMiddleware(async (context, next) => {
  const cursor = context.req.query("cursor");

  if (isUndefined(cursor)) {
    await next();
    return;
  }

  try {
    const decoded = ChatCursor.decode(cursor);

    chatCursorPayloadSchema.parse({
      id: decoded.chatId,
      t: decoded.lastActivityAt.toISOString(),
    });
  } catch {
    return context.json({ error: "Invalid cursor" }, 400);
  }

  await next();
});

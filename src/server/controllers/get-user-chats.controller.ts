import type { GetUserChatsOutput } from "@christophergerardy778/common";
import type { Context } from "hono";
import { inject, injectable } from "tsyringe";

import type { GetUserChats } from "../../core/chat/app/get-user-chats/index.ts";
import { ChatCursor } from "../../core/chat/app/ports/chat-cursor.ts";
import { GetUserChatsToken } from "../../core/chat/infrastructure/di/tokens.ts";

@injectable()
export class GetUserChatsController {
  constructor(
    @inject(GetUserChatsToken)
    private readonly getUserChats: GetUserChats
  ) {}

  public async send(context: Context): Promise<Response> {
    const cursor = context.req.query("cursor");
    const limit = context.req.query("limit") || "10";
    const userId = context.req.header("user-id") as string;

    const result = await this.getUserChats.execute({
      userId,
      limit: Number(limit),
      cursor: cursor ? ChatCursor.decode(cursor) : undefined,
    });

    return context.json<GetUserChatsOutput>({
      items: result.items.map((item) => ({
        id: item.id,
        name: item.name,
        createdAt: item.createdAt.toISOString(),
        lastActivityAt: item.lastActivityAt.toISOString(),
      })),
      hasMore: result.hasMore,
      nextCursor: result.nextCursor,
    });
  }
}

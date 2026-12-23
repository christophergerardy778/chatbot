import { and, desc, eq, lt, or } from "drizzle-orm";
import { inject, injectable } from "tsyringe";

import { Page } from "../../../shared/app/page.ts";
import { DrizzelConnection } from "../../../shared/infrastructure/persistence/drizzle-connection.ts";
import { ChatCursor } from "../../app/get-user-chats/chat-cursor.ts";
import type { ChatItem } from "../../app/get-user-chats/chat-item.ts";
import type { ChatRepository } from "../../app/ports/chat-repository.ts";
import type { Chat } from "../../domain/chat.ts";

import { chats } from "./chat-schema.ts";

@injectable()
export class ChatPostgresRepository implements ChatRepository {
  constructor(
    @inject(DrizzelConnection)
    private readonly drizzleConnection: DrizzelConnection
  ) {}

  async add(chat: Chat): Promise<void> {
    await this.drizzleConnection.database.insert(chats).values(chat);
  }

  async getByUserId(
    userId: string,
    limit: number,
    cursor?: ChatCursor
  ): Promise<Page<ChatItem>> {
    const cursorFilter = cursor
      ? or(
          lt(chats.lastActivityAt, cursor.lastActivityAt),
          and(
            eq(chats.lastActivityAt, cursor.lastActivityAt),
            lt(chats.id, cursor.chatId)
          )
        )
      : undefined;

    const rows = await this.drizzleConnection.database
      .select({
        id: chats.id,
        name: chats.name,
        createdAt: chats.createdAt,
        lastActivityAt: chats.lastActivityAt,
      })
      .from(chats)
      .where(and(eq(chats.userId, userId), cursorFilter))
      .orderBy(desc(chats.lastActivityAt), desc(chats.id))
      .limit(limit + 1);

    let nextCursor = null;
    const hasMore = rows.length > limit;
    const lastItem = rows.at(-1);

    if (hasMore && lastItem) {
      nextCursor = ChatCursor.of(lastItem.lastActivityAt, lastItem.id).encode();
    }

    return Page.of({
      hasMore,
      items: rows.slice(0, limit),
      nextCursor: nextCursor,
    });
  }
}

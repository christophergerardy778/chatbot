import type { GetUserChatsOutput } from "@christophergerardy778/common";

import type { ChatItem } from "../../../core/chat/app/get-user-chats/chat-item.ts";
import type { Page } from "../../../core/shared/app/page.ts";

export function toGetUserChatsOutput(page: Page<ChatItem>): GetUserChatsOutput {
  return {
    items: page.items.map((item) => ({
      id: item.id,
      name: item.name,
      createdAt: item.createdAt.toISOString(),
      lastActivityAt: item.lastActivityAt.toISOString(),
    })),
    hasMore: page.hasMore,
    nextCursor: page.nextCursor,
  };
}

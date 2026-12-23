import type { Page } from "../../../shared/app/page.ts";
import type { Chat } from "../../domain/chat.ts";
import type { ChatCursor } from "../get-user-chats/chat-cursor.ts";
import type { ChatItem } from "../get-user-chats/chat-item.ts";

export interface ChatRepository {
  add(chat: Chat): Promise<void>;

  getByUserId(
    userId: string,
    limit: number,
    cursor?: ChatCursor
  ): Promise<Page<ChatItem>>;
}

import type { ChatCursor } from "../ports/chat-cursor.ts";

export interface GetUserChatsQuery {
  userId: string;
  limit: number;
  cursor?: ChatCursor;
}

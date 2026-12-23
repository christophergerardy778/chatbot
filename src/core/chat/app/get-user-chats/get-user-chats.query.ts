import { Query } from "@christophergerardy778/common";

import type { ChatCursor } from "./chat-cursor.ts";

type Params = {
  userId: string;
  limit: number;
  cursor?: ChatCursor;
};

export class GetUserChatsQuery extends Query {
  public userId: string;
  public limit: number;
  public cursor?: ChatCursor;

  constructor({ userId, limit, cursor }: Params) {
    super();
    this.userId = userId;
    this.limit = limit;
    this.cursor = cursor;
  }
}

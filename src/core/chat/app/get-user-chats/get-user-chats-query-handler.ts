import type { QueryHandler, QueryResult } from "@christophergerardy778/common";
import { inject, injectable } from "tsyringe";

import { GetUserChatsToken } from "../../infrastructure/di/tokens.ts";

import { GetUserChatsQuery } from "./get-user-chats.query.ts";
import type { GetUserChats } from "./get-user-chats.ts";

@injectable()
export class GetUserChatsQueryHandler implements QueryHandler<GetUserChatsQuery> {
  constructor(
    @inject(GetUserChatsToken) private readonly getUserChats: GetUserChats
  ) {}

  subscribedTo(): string {
    return GetUserChatsQuery.name;
  }

  async handle(query: GetUserChatsQuery): Promise<QueryResult> {
    const result = await this.getUserChats.execute(query);
    return result;
  }
}

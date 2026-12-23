import { inject, injectable } from "tsyringe";

import { ChatRepositoryToken } from "../../infrastructure/di/tokens.ts";
import type { ChatRepository } from "../ports/chat-repository.ts";

import type { GetUserChatsQueryResult } from "./get-user-chats-query-result.ts";
import type { GetUserChatsQuery } from "./get-user-chats.query.ts";

@injectable()
export class GetUserChats {
  constructor(
    @inject(ChatRepositoryToken)
    private readonly chatRepository: ChatRepository
  ) {}

  public async execute(
    query: GetUserChatsQuery
  ): Promise<GetUserChatsQueryResult> {
    return this.chatRepository.getByUserId(
      query.userId,
      query.limit,
      query.cursor
    );
  }
}

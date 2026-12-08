import { inject, injectable } from "tsyringe";

import type { Page } from "../../../shared/app/page.ts";
import { ChatRepositoryToken } from "../../infrastructure/di/tokens.ts";
import type { ChatItem } from "../ports/chat-item.ts";
import type { ChatRepository } from "../ports/chat-repository.ts";

import type { GetUserChatsQuery } from "./get-user-chats.query.ts";

@injectable()
export class GetUserChats {
  constructor(
    @inject(ChatRepositoryToken)
    private readonly chatRepository: ChatRepository
  ) {}

  public async execute(query: GetUserChatsQuery): Promise<Page<ChatItem>> {
    return this.chatRepository.getByUserId(
      query.userId,
      query.limit,
      query.cursor
    );
  }
}

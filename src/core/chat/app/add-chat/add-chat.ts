import { inject, injectable } from "tsyringe";

import type { Chat } from "../../domain/chat.ts";
import { ChatRepositoryToken } from "../../infrastructure/di/tokens.ts";
import type { ChatRepository } from "../ports/chat-repository.ts";

@injectable()
export class AddChat {
  constructor(
    @inject(ChatRepositoryToken)
    private readonly chatRepository: ChatRepository
  ) {}

  public async execute(chat: Chat) {
    await this.chatRepository.add(chat);
  }
}

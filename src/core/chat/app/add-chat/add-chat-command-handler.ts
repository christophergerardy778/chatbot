import type { CommandHandler } from "@christophergerardy778/common";
import { inject, injectable } from "tsyringe";

import { Chat } from "../../domain/chat.ts";
import { AddChatToken } from "../../infrastructure/di/tokens.ts";

import { AddChatCommand } from "./add-chat-command.ts";
import type { AddChat } from "./add-chat.ts";

@injectable()
export class AddChatCommandHandler implements CommandHandler<AddChatCommand> {
  constructor(@inject(AddChatToken) private readonly addChat: AddChat) {}

  subscribedTo(): string {
    return AddChatCommand.name;
  }

  async handle(command: AddChatCommand): Promise<void> {
    const chat = Chat.empty({
      id: command.id,
      userId: command.userId,
      content: command.content,
    });

    await this.addChat.execute(chat);
  }
}

import {
  type AddChatInput,
  type AddChatOutput,
  RESPONSE,
  UniqueId,
} from "@christophergerardy778/common";
import type { Context } from "hono";
import { inject, injectable } from "tsyringe";

import type { AddChat } from "../../core/chat/app/add-chat.ts";
import { Chat } from "../../core/chat/domain/chat.ts";
import { AddChatToken } from "../../core/chat/infrastructure/di/tokens.ts";

@injectable()
export class AddChatController {
  constructor(
    @inject(AddChatToken)
    private readonly addChat: AddChat
  ) {}

  async send(context: Context) {
    const body = await context.req.json<AddChatInput>();

    const chat = Chat.empty({
      id: UniqueId.generate(),
      content: body.content,
      userId: context.req.header("user-id") as string,
    });

    await this.addChat.execute(chat);

    return context.json<AddChatOutput>(
      {
        id: chat.id,
        name: chat.name,
      },
      RESPONSE.CREATED
    );
  }
}

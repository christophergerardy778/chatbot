import {
  type AddChatInput,
  type AddChatOutput,
  type CommandBus,
  RESPONSE,
  UniqueId,
} from "@christophergerardy778/common";
import type { Context } from "hono";
import { inject, injectable } from "tsyringe";

import { AddChatCommand } from "../../core/chat/app/add-chat/add-chat-command.ts";
import { CommandBusToken } from "../../core/shared/infrastructure/di/tokens.ts";

@injectable()
export class AddChatController {
  constructor(
    @inject(CommandBusToken)
    private readonly commandBus: CommandBus
  ) {}

  async send(context: Context) {
    const body = await context.req.json<AddChatInput>();

    const addChatCommand = new AddChatCommand({
      id: UniqueId.generate(),
      content: body.content,
      userId: context.req.header("user-id") as string,
    });

    await this.commandBus.dispatch(addChatCommand);

    return context.json<AddChatOutput>(
      {
        id: addChatCommand.id,
        name: addChatCommand.content,
      },
      RESPONSE.CREATED
    );
  }
}

import type { Command, CommandBus } from "@christophergerardy778/common";
import { injectable } from "tsyringe";

import type { CommandHandlers } from "./command-handlers.ts";

@injectable()
export class InMemoryCommandBus implements CommandBus {
  constructor(private readonly commandHandlers: CommandHandlers) {}

  async dispatch(command: Command): Promise<void> {
    const handler = this.commandHandlers.get(command);
    await handler.handle(command);
  }
}

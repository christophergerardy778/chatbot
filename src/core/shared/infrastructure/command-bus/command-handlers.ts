import type { Command, CommandHandler } from "@christophergerardy778/common";

export class CommandHandlers extends Map<string, CommandHandler<Command>> {
  constructor(commandHandlers: CommandHandler<Command>[]) {
    super();

    for (const handler of commandHandlers) {
      this.set(handler.subscribedTo(), handler);
    }
  }

  get(command: Command): CommandHandler<Command> {
    const handler = super.get(command.constructor.name);

    if (!handler) {
      throw new Error(
        `No handler found for command: ${command.constructor.name}`
      );
    }

    return handler;
  }
}

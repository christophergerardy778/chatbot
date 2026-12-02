import { inject, injectable } from "tsyringe";

import { DrizzelConnection } from "../../../shared/infrastructure/persistence/drizzle-connection.ts";
import type { ChatRepository } from "../../app/ports/chat-repository.ts";
import type { Chat } from "../../domain/chat.ts";

import { chats } from "./chat-schema.ts";

@injectable()
export class ChatPostgresRepository implements ChatRepository {
  constructor(
    @inject(DrizzelConnection)
    private readonly drizzleConnection: DrizzelConnection
  ) {}

  async add(chat: Chat): Promise<void> {
    await this.drizzleConnection.database.insert(chats).values(chat);
  }
}

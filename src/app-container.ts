import type {
  Command,
  CommandBus,
  CommandHandler,
} from "@christophergerardy778/common";
import "dotenv/config";
import { container } from "tsyringe";

import { AddChatCommandHandler } from "./core/chat/app/add-chat/add-chat-command-handler.ts";
import { AddChat } from "./core/chat/app/add-chat/add-chat.ts";
import { GenerateChatResponse } from "./core/chat/app/generate-chat-response.ts";
import { GetUserChats } from "./core/chat/app/get-user-chats/index.ts";
import type { ChatLanguageModel } from "./core/chat/app/ports/chat-language-model.ts";
import type { ChatRepository } from "./core/chat/app/ports/chat-repository.ts";
import {
  AddChatToken,
  ChatLanguageModelToken,
  ChatRepositoryToken,
  GenerateChatResponseToken,
  GetUserChatsToken,
} from "./core/chat/infrastructure/di/tokens.ts";
import { OllamaChatLanguageModel } from "./core/chat/infrastructure/ollama-chat-language-model.ts";
import { ChatPostgresRepository } from "./core/chat/infrastructure/persistence/chat-postgres-repository.ts";
import { CommandHandlers } from "./core/shared/infrastructure/command-bus/command-handlers.ts";
import { InMemoryCommandBus } from "./core/shared/infrastructure/command-bus/in-memory-command-bus.ts";
import {
  CommandBusToken,
  CommandHandlerToken,
} from "./core/shared/infrastructure/di/tokens.ts";
import { DrizzelConnection } from "./core/shared/infrastructure/persistence/drizzle-connection.ts";

import { AddChatController } from "./server/controllers/add-chat.controller.ts";
import { GetUserChatsController } from "./server/controllers/get-user-chats.controller.ts";
import {
  AddChatControllerToken,
  GetUserChatsControllerToken,
} from "./server/di/tokens.ts";

// CORE
container.register<ChatLanguageModel>(ChatLanguageModelToken, {
  useClass: OllamaChatLanguageModel,
});

container.register<GenerateChatResponse>(GenerateChatResponseToken, {
  useClass: GenerateChatResponse,
});

container.registerInstance(
  DrizzelConnection,
  new DrizzelConnection(process.env.DATABASE_URL!)
);

container.register<ChatRepository>(ChatRepositoryToken, {
  useClass: ChatPostgresRepository,
});

container.register(AddChatToken, {
  useClass: AddChat,
});

container.register(GetUserChatsToken, {
  useClass: GetUserChats,
});

container.register(CommandHandlerToken, {
  useClass: AddChatCommandHandler,
});

container.registerInstance<CommandBus>(
  CommandBusToken,
  new InMemoryCommandBus(
    new CommandHandlers(
      container.resolveAll<CommandHandler<Command>>(CommandHandlerToken)
    )
  )
);

// SERVER
container.register(AddChatControllerToken, {
  useClass: AddChatController,
});

container.register(GetUserChatsControllerToken, {
  useClass: GetUserChatsController,
});

export { container as appContainer };

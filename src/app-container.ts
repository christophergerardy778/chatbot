import "dotenv/config";
import { container } from "tsyringe";

import { AddChat } from "./core/chat/app/add-chat.ts";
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

// SERVER
container.register(AddChatControllerToken, {
  useClass: AddChatController,
});

container.register(GetUserChatsControllerToken, {
  useClass: GetUserChatsController,
});

export { container as appContainer };

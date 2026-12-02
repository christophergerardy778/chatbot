import { MessageRole } from "./message-role.ts";
import { MessageStatus } from "./message-status.ts";

export class Message {
  constructor(
    public readonly chatId: string,
    public readonly role: MessageRole,
    public readonly content: string,
    public readonly sequence: number,
    public readonly createdAt: Date,
    public readonly status: MessageStatus
  ) {}

  public static create(
    chatId: string,
    role: MessageRole,
    content: string,
    sequence: number,
    status: MessageStatus
  ): Message {
    return new Message(chatId, role, content, sequence, new Date(), status);
  }

  public static createFromUser(
    chatId: string,
    content: string,
    sequence: number,
    status: MessageStatus = MessageStatus.PENDING
  ): Message {
    return Message.create(chatId, MessageRole.USER, content, sequence, status);
  }

  public static createFromAssistant(
    chatId: string,
    content: string,
    sequence: number,
    status: MessageStatus = MessageStatus.COMPLETED
  ): Message {
    return Message.create(
      chatId,
      MessageRole.ASSISTANT,
      content,
      sequence,
      status
    );
  }
}

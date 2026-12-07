export class ChatCursor {
  constructor(
    public readonly lastActivityAt: Date,
    public readonly chatId: string
  ) {}

  public static of(lastActivityAt: Date, chatId: string): ChatCursor {
    return new ChatCursor(lastActivityAt, chatId);
  }

  encode(): string {
    return Buffer.from(
      JSON.stringify({
        t: this.lastActivityAt.toISOString(),
        id: this.chatId,
      })
    ).toString("base64url");
  }

  static decode(raw: string): ChatCursor {
    const parsed = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    return new ChatCursor(new Date(parsed.t), parsed.id);
  }
}

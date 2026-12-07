export class ChatItem {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly createdAt: Date,
    public readonly lastActivityAt: Date
  ) {}

  public static of(
    values: Pick<ChatItem, "id" | "name" | "createdAt" | "lastActivityAt">
  ): ChatItem {
    return new ChatItem(
      values.id,
      values.name,
      values.createdAt,
      values.lastActivityAt
    );
  }
}

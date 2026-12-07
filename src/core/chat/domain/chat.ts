export class Chat {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly name: string,
    public readonly summary: string,
    public readonly nextSequence: number,
    public readonly factsUntilSequence: number,
    public readonly createdAt: Date,
    public readonly lastActivityAt: Date
  ) {}

  public static empty(
    data: Pick<Chat, "id" | "userId"> & { content: string }
  ): Chat {
    const now = new Date();
    return new Chat(data.id, data.userId, data.content, "", 0, 0, now, now);
  }
}

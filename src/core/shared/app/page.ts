export class Page<Item> {
  constructor(
    public readonly items: Item[],
    public readonly hasMore: boolean,
    public readonly nextCursor: string | null
  ) {}

  public static of<Item>(
    values: Pick<Page<Item>, "items" | "hasMore" | "nextCursor">
  ): Page<Item> {
    return new Page(values.items, values.hasMore, values.nextCursor);
  }
}

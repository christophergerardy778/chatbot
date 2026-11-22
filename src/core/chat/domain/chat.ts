export class Chat {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly name: string,
    public readonly summary: string,
    public readonly nextSequence: number,
    public readonly factsUntilSequence: number,
    public readonly createdAt: Date
  ) {}
}

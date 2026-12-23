import {
  Query,
  type QueryBus,
  type QueryResult,
} from "@christophergerardy778/common";

import type { QueryHandlers } from "./query-handlers.ts";

export class InMemoryQueryBus implements QueryBus {
  constructor(private readonly queryHandlers: QueryHandlers) {}

  async ask<R extends QueryResult>(query: Query): Promise<R> {
    const handler = this.queryHandlers.get(query);
    return handler.handle(query) as unknown as R;
  }
}

import {
  type Query,
  type QueryHandler,
  QueryHandlerNotRegisteredError,
  type QueryResult,
} from "@christophergerardy778/common";
import { injectable } from "tsyringe";

@injectable()
export class QueryHandlers extends Map<string, QueryHandler<QueryResult>> {
  constructor(queryHandlers: QueryHandler<QueryResult>[]) {
    super();

    queryHandlers.forEach((handler) => {
      this.set(handler.subscribedTo(), handler);
    });
  }

  public get(query: Query): QueryHandler<QueryResult> {
    const handler = super.get(query.constructor.name);

    if (!handler) {
      throw new QueryHandlerNotRegisteredError(query.constructor.name);
    }

    return handler;
  }
}

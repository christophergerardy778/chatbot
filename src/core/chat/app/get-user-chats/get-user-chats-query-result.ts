import type { QueryResult } from "@christophergerardy778/common";

import { Page } from "../../../shared/app/page.ts";

import type { ChatItem } from "./chat-item.ts";

export class GetUserChatsQueryResult
  extends Page<ChatItem>
  implements QueryResult {}

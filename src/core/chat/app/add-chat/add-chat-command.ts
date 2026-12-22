import { Command } from "@christophergerardy778/common";

type Params = {
  id: string;
  userId: string;
  content: string;
};

export class AddChatCommand extends Command {
  id: string;
  content: string;
  userId: string;

  constructor({ id, content, userId }: Params) {
    super();

    this.id = id;
    this.userId = userId;
    this.content = content;
  }
}

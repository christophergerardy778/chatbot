import { NodePgDatabase, drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { injectable } from "tsyringe";

@injectable()
export class DrizzelConnection {
  private readonly pool: Pool;
  private readonly connection: NodePgDatabase;

  constructor(connectionURL: string) {
    this.pool = new Pool({ connectionString: connectionURL });
    this.connection = drizzle(this.pool);
  }

  get database(): NodePgDatabase {
    return this.connection;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}

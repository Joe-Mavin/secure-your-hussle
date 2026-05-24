import pg from 'pg';

import type { DatabaseClient, QueryResult } from './databaseClient.js';

export class PostgresDatabaseClient implements DatabaseClient {
  private readonly pool: pg.Pool;

  constructor(connectionString: string) {
    this.pool = new pg.Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
    });
  }

  async query<T>(sql: string, params: readonly unknown[] = []): Promise<QueryResult<T>> {
    const result = await this.pool.query(sql, [...params]);
    return {
      rows: result.rows as T[],
      rowCount: result.rowCount ?? 0,
    };
  }
}

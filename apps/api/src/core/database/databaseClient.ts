export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}

export interface DatabaseClient {
  query<T>(sql: string, params?: readonly unknown[]): Promise<QueryResult<T>>;
}


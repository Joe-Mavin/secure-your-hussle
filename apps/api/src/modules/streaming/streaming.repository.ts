import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { CreateLiveSessionInput, LiveSession } from './streaming.types.js';

interface LiveSessionRow {
  id: string;
  alias: string;
  price_cents: number;
  privacy_mode: LiveSession['privacyMode'];
  status: LiveSession['status'];
}

export interface StreamingRepository {
  list(): Promise<LiveSession[]>;
  create(input: CreateLiveSessionInput): Promise<LiveSession>;
}

export class PostgresStreamingRepository implements StreamingRepository {
  constructor(private readonly database: DatabaseClient) {}

  async list(): Promise<LiveSession[]> {
    const result = await this.database.query<LiveSessionRow>(
      `SELECT live_sessions.id, users.alias, live_sessions.price_cents,
              live_sessions.privacy_mode, live_sessions.status
       FROM live_sessions
       JOIN users ON users.id = live_sessions.host_id
       WHERE live_sessions.status <> 'ended'
       ORDER BY live_sessions.created_at DESC
       LIMIT 50`,
    );
    return result.rows.map(mapLiveSession);
  }

  async create(input: CreateLiveSessionInput): Promise<LiveSession> {
    const result = await this.database.query<LiveSessionRow>(
      `INSERT INTO live_sessions (host_id, price_cents, privacy_mode)
       VALUES ($1, $2, $3)
       RETURNING id, (SELECT alias FROM users WHERE id = $1) AS alias, price_cents, privacy_mode, status`,
      [input.hostId, input.priceCents, input.privacyMode],
    );
    return mapLiveSession(result.rows[0]);
  }
}

function mapLiveSession(row: LiveSessionRow): LiveSession {
  return {
    id: row.id,
    hostAlias: row.alias,
    priceCents: row.price_cents,
    privacyMode: row.privacy_mode,
    status: row.status,
  };
}


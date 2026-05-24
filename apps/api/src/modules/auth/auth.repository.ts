import type { DatabaseClient } from '../../core/database/databaseClient.js';
import { sha256 } from '../../core/security/hash.js';
import type { AuthUser, UserRecord } from './auth.types.js';

interface UserRow {
  id: string;
  alias: string;
  password_hash: string;
  reputation_score: number;
  verification_level: string;
}

export interface UserRepository {
  findByAlias(alias: string): Promise<UserRecord | null>;
  findById(userId: string): Promise<AuthUser | null>;
  create(alias: string, passwordHash: string): Promise<UserRecord>;
  createRefreshSession(userId: string, refreshToken: string, expiresAt: Date): Promise<void>;
}

export class PostgresUserRepository implements UserRepository {
  constructor(private readonly database: DatabaseClient) {}

  async findByAlias(alias: string): Promise<UserRecord | null> {
    const result = await this.database.query<UserRow>(
      `SELECT id, alias, password_hash, reputation_score, verification_level
       FROM users
       WHERE alias = $1 AND deleted_at IS NULL`,
      [alias],
    );
    return result.rows[0] ? mapUserRecord(result.rows[0]) : null;
  }

  async findById(userId: string): Promise<AuthUser | null> {
    const result = await this.database.query<UserRow>(
      `SELECT id, alias, password_hash, reputation_score, verification_level
       FROM users
       WHERE id = $1 AND deleted_at IS NULL`,
      [userId],
    );
    return result.rows[0] ? mapAuthUser(result.rows[0]) : null;
  }

  async create(alias: string, passwordHash: string): Promise<UserRecord> {
    const result = await this.database.query<UserRow>(
      `INSERT INTO users (alias, password_hash)
       VALUES ($1, $2)
       RETURNING id, alias, password_hash, reputation_score, verification_level`,
      [alias, passwordHash],
    );
    return mapUserRecord(result.rows[0]);
  }

  async createRefreshSession(userId: string, refreshToken: string, expiresAt: Date): Promise<void> {
    await this.database.query(
      `INSERT INTO refresh_sessions (user_id, token_hash, expires_at)
       VALUES ($1, $2, $3)`,
      [userId, sha256(refreshToken), expiresAt],
    );
  }
}

function mapAuthUser(row: UserRow): AuthUser {
  return {
    id: row.id,
    alias: row.alias,
    reputationScore: row.reputation_score,
    verificationLevel: row.verification_level,
  };
}

function mapUserRecord(row: UserRow): UserRecord {
  return {
    ...mapAuthUser(row),
    passwordHash: row.password_hash,
  };
}


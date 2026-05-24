import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { DiscoveryFilters, DiscoveryProfile } from './discovery.types.js';

interface DiscoveryRow {
  id: string;
  alias: string;
  avatar_url: string | null;
  reputation_score: number;
  verification_level: 'unverified' | 'community' | 'document' | 'trusted';
}

export interface DiscoveryRepository {
  list(filters: DiscoveryFilters): Promise<DiscoveryProfile[]>;
}

export class PostgresDiscoveryRepository implements DiscoveryRepository {
  constructor(private readonly database: DatabaseClient) {}

  async list(filters: DiscoveryFilters): Promise<DiscoveryProfile[]> {
    const result = await this.database.query<DiscoveryRow>(
      `SELECT users.id, users.alias, profiles.avatar_url, users.reputation_score, users.verification_level
       FROM users
       LEFT JOIN profiles ON profiles.user_id = users.id
       WHERE users.deleted_at IS NULL
       AND users.reputation_score >= $1
       AND ($2::boolean = false OR users.verification_level <> 'unverified')
       ORDER BY users.reputation_score DESC, users.created_at DESC
       LIMIT 50`,
      [filters.minReputation, filters.verifiedOnly],
    );

    return result.rows.map((row) => ({
      id: row.id,
      alias: row.alias,
      avatarUrl: row.avatar_url ?? undefined,
      reputationScore: row.reputation_score,
      verificationLevel: row.verification_level,
      distanceLabel: 'Approximate',
    }));
  }
}


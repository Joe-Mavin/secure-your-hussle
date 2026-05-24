import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { AnonymousProfile, ProfileUpdateInput } from './profile.types.js';

interface ProfileRow {
  id: string;
  alias: string;
  avatar_url: string | null;
  bio_ciphertext: Buffer | null;
  verification_level: string;
  reputation_score: number;
}

export interface ProfileRepository {
  findByUserId(userId: string): Promise<(AnonymousProfile & { encryptedBio?: Buffer }) | null>;
  update(userId: string, input: ProfileUpdateInput & { encryptedBio?: Buffer }): Promise<AnonymousProfile>;
}

export class PostgresProfileRepository implements ProfileRepository {
  constructor(private readonly database: DatabaseClient) {}

  async findByUserId(userId: string): Promise<(AnonymousProfile & { encryptedBio?: Buffer }) | null> {
    const result = await this.database.query<ProfileRow>(
      `SELECT users.id, users.alias, profiles.avatar_url, profiles.bio_ciphertext,
              users.verification_level, users.reputation_score
       FROM users
       LEFT JOIN profiles ON profiles.user_id = users.id
       WHERE users.id = $1 AND users.deleted_at IS NULL`,
      [userId],
    );

    return result.rows[0] ? mapProfile(result.rows[0]) : null;
  }

  async update(userId: string, input: ProfileUpdateInput & { encryptedBio?: Buffer }): Promise<AnonymousProfile> {
    await this.database.query(
      `INSERT INTO profiles (user_id, avatar_url, bio_ciphertext)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id)
       DO UPDATE SET avatar_url = EXCLUDED.avatar_url,
                     bio_ciphertext = EXCLUDED.bio_ciphertext,
                     updated_at = now()`,
      [userId, input.avatarUrl ?? null, input.encryptedBio ?? null],
    );

    const profile = await this.findByUserId(userId);
    if (!profile) {
      throw new Error('Profile update failed');
    }
    return profile;
  }
}

function mapProfile(row: ProfileRow): AnonymousProfile & { encryptedBio?: Buffer } {
  return {
    id: row.id,
    alias: row.alias,
    avatarUrl: row.avatar_url ?? undefined,
    encryptedBio: row.bio_ciphertext ?? undefined,
    verificationLevel: row.verification_level,
    reputationScore: row.reputation_score,
  };
}


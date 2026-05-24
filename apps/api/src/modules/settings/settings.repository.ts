import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { PrivacySettings } from './settings.types.js';

export interface SettingsRepository {
  getPrivacy(userId: string): Promise<PrivacySettings>;
  updatePrivacy(userId: string, settings: PrivacySettings): Promise<PrivacySettings>;
}

const defaultSettings: PrivacySettings = {
  darkMode: true,
  hideDiscoveryDistance: true,
  allowScreenshots: false,
  defaultMessageTtlMinutes: 30,
};

export class PostgresSettingsRepository implements SettingsRepository {
  constructor(private readonly database: DatabaseClient) {}

  async getPrivacy(userId: string): Promise<PrivacySettings> {
    const result = await this.database.query<{ preferences: PrivacySettings | null }>(
      `SELECT preferences FROM profiles WHERE user_id = $1`,
      [userId],
    );
    return {
      ...defaultSettings,
      ...(result.rows[0]?.preferences ?? {}),
    };
  }

  async updatePrivacy(userId: string, settings: PrivacySettings): Promise<PrivacySettings> {
    await this.database.query(
      `INSERT INTO profiles (user_id, preferences)
       VALUES ($1, $2)
       ON CONFLICT (user_id)
       DO UPDATE SET preferences = EXCLUDED.preferences, updated_at = now()`,
      [userId, settings],
    );
    return settings;
  }
}


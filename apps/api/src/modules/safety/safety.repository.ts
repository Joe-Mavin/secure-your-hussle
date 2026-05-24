import type { DatabaseClient } from '../../core/database/databaseClient.js';
import type { SosEvent, TrustedContact, TriggerSosInput } from './safety.types.js';

interface SosEventRow {
  id: string;
  status: 'active' | 'resolved';
  created_at: Date;
}

interface TrustedContactRow {
  id: string;
  alias: string;
  channel: 'sms' | 'email' | 'in_app';
  verified_at: Date | null;
}

export interface SafetyRepository {
  triggerSos(input: TriggerSosInput, encryptedMessage: Buffer | null): Promise<SosEvent>;
  trustedContacts(userId: string): Promise<TrustedContact[]>;
}

export class PostgresSafetyRepository implements SafetyRepository {
  constructor(private readonly database: DatabaseClient) {}

  async triggerSos(input: TriggerSosInput, encryptedMessage: Buffer | null): Promise<SosEvent> {
    const result = await this.database.query<SosEventRow>(
      `INSERT INTO sos_events (user_id, message_ciphertext, expires_at)
       VALUES ($1, $2, now() + interval '24 hours')
       RETURNING id, status, created_at`,
      [input.userId, encryptedMessage],
    );
    return mapSos(result.rows[0]);
  }

  async trustedContacts(userId: string): Promise<TrustedContact[]> {
    const result = await this.database.query<TrustedContactRow>(
      `SELECT id, alias, channel, verified_at
       FROM trusted_contacts
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows.map((row) => ({
      id: row.id,
      alias: row.alias,
      channel: row.channel,
      verified: Boolean(row.verified_at),
    }));
  }
}

function mapSos(row: SosEventRow): SosEvent {
  return {
    id: row.id,
    status: row.status,
    createdAt: row.created_at.toISOString(),
  };
}


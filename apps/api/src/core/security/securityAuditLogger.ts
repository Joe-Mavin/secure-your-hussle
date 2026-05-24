import type { Logger } from 'pino';

import type { DatabaseClient } from '../database/databaseClient.js';
import { sha256 } from './hash.js';

export interface AuditEventInput {
  actorId?: string;
  eventType: string;
  severity?: 'info' | 'warning' | 'critical';
  ip?: string;
  deviceId?: string;
  metadata?: Record<string, unknown>;
}

export interface AuditLogger {
  record(event: AuditEventInput): Promise<void>;
}

export class SecurityAuditLogger implements AuditLogger {
  constructor(
    private readonly database: DatabaseClient,
    private readonly logger: Logger,
  ) {}

  async record(event: AuditEventInput): Promise<void> {
    this.logger.info({ eventType: event.eventType, actorId: event.actorId }, 'security event');
    await this.database.query(
      `INSERT INTO audit_events (actor_id, event_type, severity, ip_hash, device_hash, metadata)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        event.actorId ?? null,
        event.eventType,
        event.severity ?? 'info',
        event.ip ? sha256(event.ip) : null,
        event.deviceId ? sha256(event.deviceId) : null,
        event.metadata ?? {},
      ],
    );
  }
}


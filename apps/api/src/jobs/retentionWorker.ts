import cron from 'node-cron';

import type { DatabaseClient } from '../core/database/databaseClient.js';

export function scheduleRetentionWorker(database: DatabaseClient): void {
  cron.schedule('*/15 * * * *', async () => {
    await database.query('DELETE FROM messages WHERE expires_at < now() OR deleted_at IS NOT NULL');
    await database.query("DELETE FROM location_tokens WHERE expires_at < now() OR revoked_at < now() - interval '24 hours'");
    await database.query("DELETE FROM refresh_sessions WHERE expires_at < now() OR revoked_at < now() - interval '24 hours'");
    await database.query("DELETE FROM sos_events WHERE expires_at < now() OR resolved_at < now() - interval '7 days'");
  });
}

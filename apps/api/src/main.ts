import { createServer } from 'node:http';

import { createApp } from './app.js';
import { createContainer } from './container.js';
import { env } from './core/config/env.js';
import { scheduleRetentionWorker } from './jobs/retentionWorker.js';
import { attachRealtimeServer } from './realtime/socketServer.js';

const container = createContainer();
const app = createApp(container);
const server = createServer(app);

attachRealtimeServer(server, container);
scheduleRetentionWorker(container.database);

server.listen(env.port, () => {
  container.logger.info({ port: env.port }, 'Safe Accross API listening');
});

import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';

import type { AppContainer } from './container.js';
import { env } from './core/config/env.js';
import { errorHandler } from './core/errors/errorHandler.js';
import { notFoundHandler } from './core/errors/notFoundHandler.js';
import { authenticate } from './core/middleware/authenticate.js';
import { rejectCookieAuthWithoutCsrf } from './core/middleware/csrfProtection.js';
import { authRateLimiter, generalRateLimiter, paymentRateLimiter } from './core/middleware/rateLimiters.js';
import { sanitizeInput } from './core/middleware/sanitizeInput.js';
import { createAuthRouter } from './modules/auth/auth.routes.js';
import { createDiscoveryRouter } from './modules/discovery/discovery.routes.js';
import { createMessagingRouter } from './modules/messaging/messaging.routes.js';
import { createNavigationRouter } from './modules/navigation/navigation.routes.js';
import { createPaymentsRouter } from './modules/payments/payments.routes.js';
import { createProfileRouter } from './modules/profile/profile.routes.js';
import { createSafetyRouter } from './modules/safety/safety.routes.js';
import { createSettingsRouter } from './modules/settings/settings.routes.js';
import { createStreamingRouter } from './modules/streaming/streaming.routes.js';

export function createApp(container: AppContainer) {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.allowedOrigins,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '200kb' }));
  app.use(pinoHttp({ logger: container.logger }));
  app.use(sanitizeInput);
  app.use(rejectCookieAuthWithoutCsrf);
  app.use(generalRateLimiter);

  app.get('/health', (_req, res) => {
    res.status(200).json({ success: true, data: { status: 'ok' } });
  });

  app.use('/api/v1/auth', authRateLimiter, createAuthRouter(container.authController, container.tokenService));
  app.use('/api/v1/profile', authenticate(container.tokenService), createProfileRouter(container.profileController));
  app.use('/api/v1/discovery', authenticate(container.tokenService), createDiscoveryRouter(container.discoveryController));
  app.use('/api/v1/messages', authenticate(container.tokenService), createMessagingRouter(container.messagingController));
  app.use('/api/v1/navigation', authenticate(container.tokenService), createNavigationRouter(container.navigationController));
  app.use('/api/v1/payments', paymentRateLimiter, createPaymentsRouter(container.paymentsController, container.tokenService));
  app.use('/api/v1/streaming', authenticate(container.tokenService), createStreamingRouter(container.streamingController));
  app.use('/api/v1/safety', authenticate(container.tokenService), createSafetyRouter(container.safetyController));
  app.use('/api/v1/settings', authenticate(container.tokenService), createSettingsRouter(container.settingsController));

  app.use(notFoundHandler);
  app.use(errorHandler(container.logger));

  return app;
}

import pino from 'pino';

import { env } from './core/config/env.js';
import { PostgresDatabaseClient } from './core/database/postgresClient.js';
import { EncryptionService } from './core/security/encryptionService.js';
import { PasswordHasher } from './core/security/passwordHasher.js';
import { SecurityAuditLogger } from './core/security/securityAuditLogger.js';
import { JwtTokenService } from './core/security/tokenService.js';
import { AuthController } from './modules/auth/auth.controller.js';
import { PostgresUserRepository } from './modules/auth/auth.repository.js';
import { AuthService } from './modules/auth/auth.service.js';
import { DiscoveryController } from './modules/discovery/discovery.controller.js';
import { PostgresDiscoveryRepository } from './modules/discovery/discovery.repository.js';
import { DiscoveryService } from './modules/discovery/discovery.service.js';
import { MessagingController } from './modules/messaging/messaging.controller.js';
import { PostgresMessagingRepository } from './modules/messaging/messaging.repository.js';
import { MessagingService } from './modules/messaging/messaging.service.js';
import { NavigationController } from './modules/navigation/navigation.controller.js';
import { PostgresNavigationRepository } from './modules/navigation/navigation.repository.js';
import { NavigationService } from './modules/navigation/navigation.service.js';
import { MpesaClient } from './modules/payments/mpesa/mpesaClient.js';
import { PaymentsController } from './modules/payments/payments.controller.js';
import { PostgresPaymentsRepository } from './modules/payments/payments.repository.js';
import { PaymentsService } from './modules/payments/payments.service.js';
import { ProfileController } from './modules/profile/profile.controller.js';
import { PostgresProfileRepository } from './modules/profile/profile.repository.js';
import { ProfileService } from './modules/profile/profile.service.js';
import { SafetyController } from './modules/safety/safety.controller.js';
import { PostgresSafetyRepository } from './modules/safety/safety.repository.js';
import { SafetyService } from './modules/safety/safety.service.js';
import { SettingsController } from './modules/settings/settings.controller.js';
import { PostgresSettingsRepository } from './modules/settings/settings.repository.js';
import { SettingsService } from './modules/settings/settings.service.js';
import { PostgresStreamingRepository } from './modules/streaming/streaming.repository.js';
import { StreamingController } from './modules/streaming/streaming.controller.js';
import { StreamingService } from './modules/streaming/streaming.service.js';

export function createContainer() {
  const logger = pino({ level: env.logLevel });
  const database = new PostgresDatabaseClient(env.databaseUrl);
  const encryptionService = new EncryptionService(env.fieldEncryptionKey);
  const tokenService = new JwtTokenService(env.jwt);
  const passwordHasher = new PasswordHasher();
  const auditLogger = new SecurityAuditLogger(database, logger);

  const userRepository = new PostgresUserRepository(database);
  const profileRepository = new PostgresProfileRepository(database);
  const discoveryRepository = new PostgresDiscoveryRepository(database);
  const messagingRepository = new PostgresMessagingRepository(database);
  const navigationRepository = new PostgresNavigationRepository(database);
  const paymentsRepository = new PostgresPaymentsRepository(database);
  const streamingRepository = new PostgresStreamingRepository(database);
  const safetyRepository = new PostgresSafetyRepository(database);
  const settingsRepository = new PostgresSettingsRepository(database);

  const authService = new AuthService(userRepository, passwordHasher, tokenService, auditLogger);
  const profileService = new ProfileService(profileRepository, encryptionService);
  const discoveryService = new DiscoveryService(discoveryRepository);
  const messagingService = new MessagingService(messagingRepository);
  const navigationService = new NavigationService(navigationRepository);
  const mpesaClient = new MpesaClient(env.mpesa);
  const paymentsService = new PaymentsService(paymentsRepository, mpesaClient, encryptionService, auditLogger);
  const streamingService = new StreamingService(streamingRepository);
  const safetyService = new SafetyService(safetyRepository, encryptionService, auditLogger);
  const settingsService = new SettingsService(settingsRepository);

  return {
    logger,
    database,
    tokenService,
    authController: new AuthController(authService),
    profileController: new ProfileController(profileService),
    discoveryController: new DiscoveryController(discoveryService),
    messagingController: new MessagingController(messagingService),
    navigationController: new NavigationController(navigationService),
    paymentsController: new PaymentsController(paymentsService),
    streamingController: new StreamingController(streamingService),
    safetyController: new SafetyController(safetyService),
    settingsController: new SettingsController(settingsService),
  };
}

export type AppContainer = ReturnType<typeof createContainer>;


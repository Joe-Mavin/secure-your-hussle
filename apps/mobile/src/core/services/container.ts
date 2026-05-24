import { AuthApi } from '../../modules/auth/api/authApi';
import { AuthRepositoryImpl } from '../../modules/auth/repository/authRepository';
import { AuthServiceImpl } from '../../modules/auth/services/authService';
import { DiscoveryApi } from '../../modules/discovery/api/discoveryApi';
import { DiscoveryRepositoryImpl } from '../../modules/discovery/repository/discoveryRepository';
import { DiscoveryServiceImpl } from '../../modules/discovery/services/discoveryService';
import { MessagingApi } from '../../modules/messaging/api/messagingApi';
import { MessagingRepositoryImpl } from '../../modules/messaging/repository/messagingRepository';
import { MessagingServiceImpl } from '../../modules/messaging/services/messagingService';
import { NavigationApi } from '../../modules/navigation/api/navigationApi';
import { NavigationRepositoryImpl } from '../../modules/navigation/repository/navigationRepository';
import { NavigationServiceImpl } from '../../modules/navigation/services/navigationService';
import { PaymentsApi } from '../../modules/payments/api/paymentsApi';
import { PaymentsRepositoryImpl } from '../../modules/payments/repository/paymentsRepository';
import { MpesaPaymentService } from '../../modules/payments/services/paymentService';
import { ProfileApi } from '../../modules/profile/api/profileApi';
import { ProfileRepositoryImpl } from '../../modules/profile/repository/profileRepository';
import { ProfileServiceImpl } from '../../modules/profile/services/profileService';
import { SafetyApi } from '../../modules/safety/api/safetyApi';
import { SafetyRepositoryImpl } from '../../modules/safety/repository/safetyRepository';
import { SafetyServiceImpl } from '../../modules/safety/services/safetyService';
import { SettingsApi } from '../../modules/settings/api/settingsApi';
import { SettingsRepositoryImpl } from '../../modules/settings/repository/settingsRepository';
import { SettingsServiceImpl } from '../../modules/settings/services/settingsService';
import { StreamingApi } from '../../modules/streaming/api/streamingApi';
import { StreamingRepositoryImpl } from '../../modules/streaming/repository/streamingRepository';
import { StreamingServiceImpl } from '../../modules/streaming/services/streamingService';
import { TweetNaclCryptoProvider } from '../security/cryptoProvider';
import { SecureKeyManager } from '../security/keyManager';
import { ExpoSecureStorage } from '../storage/secureStorage';
import { FetchHttpClient } from './httpClient';

const secureStorage = new ExpoSecureStorage();
const httpClient = new FetchHttpClient(secureStorage);
const cryptoProvider = new TweetNaclCryptoProvider();
const keyManager = new SecureKeyManager(secureStorage, cryptoProvider);

export const container = {
  secureStorage,
  httpClient,
  cryptoProvider,
  keyManager,
  authService: new AuthServiceImpl(new AuthRepositoryImpl(new AuthApi(httpClient)), secureStorage),
  profileService: new ProfileServiceImpl(new ProfileRepositoryImpl(new ProfileApi(httpClient))),
  discoveryService: new DiscoveryServiceImpl(new DiscoveryRepositoryImpl(new DiscoveryApi(httpClient))),
  messagingService: new MessagingServiceImpl(
    new MessagingRepositoryImpl(new MessagingApi(httpClient)),
    keyManager,
    cryptoProvider,
  ),
  navigationService: new NavigationServiceImpl(
    new NavigationRepositoryImpl(new NavigationApi(httpClient)),
    cryptoProvider,
  ),
  paymentsService: new MpesaPaymentService(new PaymentsRepositoryImpl(new PaymentsApi(httpClient))),
  streamingService: new StreamingServiceImpl(new StreamingRepositoryImpl(new StreamingApi(httpClient))),
  safetyService: new SafetyServiceImpl(new SafetyRepositoryImpl(new SafetyApi(httpClient))),
  settingsService: new SettingsServiceImpl(new SettingsRepositoryImpl(new SettingsApi(httpClient))),
};

export type AppContainer = typeof container;


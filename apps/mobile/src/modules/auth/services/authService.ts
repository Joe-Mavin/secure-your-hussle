import { STORAGE_KEYS } from '../../../core/constants/storageKeys';
import type { SecureStorage } from '../../../core/storage/secureStorage';
import type { AuthRepository } from '../repository/authRepository';
import type { AuthSession, LoginInput, RegisterInput } from '../types';

export interface AuthService {
  register(input: RegisterInput): Promise<AuthSession>;
  login(input: LoginInput): Promise<AuthSession>;
  logout(): Promise<void>;
  restoreSession(): Promise<AuthSession | null>;
}

export class AuthServiceImpl implements AuthService {
  constructor(
    private readonly repository: AuthRepository,
    private readonly secureStorage: SecureStorage,
  ) {}

  async register(input: RegisterInput): Promise<AuthSession> {
    const session = await this.repository.register(input);
    await this.persistTokens(session);
    return session;
  }

  async login(input: LoginInput): Promise<AuthSession> {
    const session = await this.repository.login(input);
    await this.persistTokens(session);
    return session;
  }

  async logout(): Promise<void> {
    await this.repository.logout();
    await this.secureStorage.removeItem(STORAGE_KEYS.accessToken);
    await this.secureStorage.removeItem(STORAGE_KEYS.refreshToken);
  }

  async restoreSession(): Promise<AuthSession | null> {
    const accessToken = await this.secureStorage.getItem(STORAGE_KEYS.accessToken);
    if (!accessToken) {
      return null;
    }

    try {
      return await this.repository.session();
    } catch {
      await this.secureStorage.removeItem(STORAGE_KEYS.accessToken);
      await this.secureStorage.removeItem(STORAGE_KEYS.refreshToken);
      return null;
    }
  }

  private async persistTokens(session: AuthSession): Promise<void> {
    await this.secureStorage.setItem(STORAGE_KEYS.accessToken, session.tokens.accessToken);
    await this.secureStorage.setItem(STORAGE_KEYS.refreshToken, session.tokens.refreshToken);
  }
}


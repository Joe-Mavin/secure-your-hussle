import { AuthServiceImpl } from './authService';
import { STORAGE_KEYS } from '../../../core/constants/storageKeys';
import type { SecureStorage } from '../../../core/storage/secureStorage';
import type { AuthRepository } from '../repository/authRepository';
import type { AuthSession, LoginInput, RegisterInput } from '../types';

const session: AuthSession = {
  user: {
    id: 'user-1',
    alias: 'quiet_route',
    reputationScore: 10,
    verificationLevel: 'community',
  },
  tokens: {
    accessToken: 'access',
    refreshToken: 'refresh',
    expiresInSeconds: 900,
  },
};

class MemoryStorage implements SecureStorage {
  readonly values = new Map<string, string>();

  async getItem(key: string): Promise<string | null> {
    return this.values.get(key) ?? null;
  }

  async setItem(key: string, value: string): Promise<void> {
    this.values.set(key, value);
  }

  async removeItem(key: string): Promise<void> {
    this.values.delete(key);
  }
}

class FakeAuthRepository implements AuthRepository {
  registerInput?: RegisterInput;
  loginInput?: LoginInput;

  async register(input: RegisterInput): Promise<AuthSession> {
    this.registerInput = input;
    return session;
  }

  async login(input: LoginInput): Promise<AuthSession> {
    this.loginInput = input;
    return session;
  }

  async session(): Promise<AuthSession> {
    return session;
  }

  async logout(): Promise<void> {
    return undefined;
  }
}

describe('AuthServiceImpl', () => {
  it('persists tokens after login', async () => {
    const storage = new MemoryStorage();
    const service = new AuthServiceImpl(new FakeAuthRepository(), storage);

    await service.login({ alias: 'quiet_route', password: 'long-safe-password' });

    expect(await storage.getItem(STORAGE_KEYS.accessToken)).toBe('access');
    expect(await storage.getItem(STORAGE_KEYS.refreshToken)).toBe('refresh');
  });

  it('restores a session only when an access token exists', async () => {
    const storage = new MemoryStorage();
    const service = new AuthServiceImpl(new FakeAuthRepository(), storage);

    await expect(service.restoreSession()).resolves.toBeNull();
    await storage.setItem(STORAGE_KEYS.accessToken, 'access');
    await expect(service.restoreSession()).resolves.toEqual(session);
  });
});


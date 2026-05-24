import { STORAGE_KEYS } from '../constants/storageKeys';
import type { KeyPair, CryptoProvider } from './cryptoProvider';
import type { SecureStorage } from '../storage/secureStorage';

export interface KeyManager {
  getOrCreateKeyPair(): Promise<KeyPair>;
  clearKeys(): Promise<void>;
}

export class SecureKeyManager implements KeyManager {
  constructor(
    private readonly storage: SecureStorage,
    private readonly cryptoProvider: CryptoProvider,
  ) {}

  async getOrCreateKeyPair(): Promise<KeyPair> {
    const stored = await this.storage.getItem(STORAGE_KEYS.keyPair);
    if (stored) {
      return JSON.parse(stored) as KeyPair;
    }

    const keyPair = this.cryptoProvider.createKeyPair();
    await this.storage.setItem(STORAGE_KEYS.keyPair, JSON.stringify(keyPair));
    return keyPair;
  }

  async clearKeys(): Promise<void> {
    await this.storage.removeItem(STORAGE_KEYS.keyPair);
  }
}


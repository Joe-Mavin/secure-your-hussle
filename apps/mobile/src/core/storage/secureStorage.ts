import * as ExpoSecureStore from 'expo-secure-store';

export interface SecureStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

export class ExpoSecureStorage implements SecureStorage {
  async getItem(key: string): Promise<string | null> {
    return ExpoSecureStore.getItemAsync(key);
  }

  async setItem(key: string, value: string): Promise<void> {
    await ExpoSecureStore.setItemAsync(key, value, {
      keychainAccessible: ExpoSecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  }

  async removeItem(key: string): Promise<void> {
    await ExpoSecureStore.deleteItemAsync(key);
  }
}


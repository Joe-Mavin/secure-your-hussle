import type { SettingsRepository } from './settings.repository.js';
import type { PrivacySettings } from './settings.types.js';

export class SettingsService {
  constructor(private readonly repository: SettingsRepository) {}

  getPrivacy(userId: string): Promise<PrivacySettings> {
    return this.repository.getPrivacy(userId);
  }

  updatePrivacy(userId: string, settings: PrivacySettings): Promise<PrivacySettings> {
    return this.repository.updatePrivacy(userId, settings);
  }
}


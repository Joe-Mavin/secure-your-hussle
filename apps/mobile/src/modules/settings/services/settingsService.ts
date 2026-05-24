import type { SettingsRepository } from '../repository/settingsRepository';
import type { PrivacySettings } from '../types';

export interface SettingsService {
  getPrivacy(): Promise<PrivacySettings>;
  updatePrivacy(input: PrivacySettings): Promise<PrivacySettings>;
}

export class SettingsServiceImpl implements SettingsService {
  constructor(private readonly repository: SettingsRepository) {}

  getPrivacy(): Promise<PrivacySettings> {
    return this.repository.privacy();
  }

  updatePrivacy(input: PrivacySettings): Promise<PrivacySettings> {
    return this.repository.updatePrivacy(input);
  }
}


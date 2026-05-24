import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { SettingsApi } from '../api/settingsApi';
import { toPrivacySettings } from '../models/settingsModels';
import type { PrivacySettings } from '../types';

export interface SettingsRepository {
  privacy(): Promise<PrivacySettings>;
  updatePrivacy(input: PrivacySettings): Promise<PrivacySettings>;
}

export class SettingsRepositoryImpl implements SettingsRepository {
  constructor(private readonly api: SettingsApi) {}

  async privacy(): Promise<PrivacySettings> {
    return toPrivacySettings(unwrapApiResponse(await this.api.privacy()));
  }

  async updatePrivacy(input: PrivacySettings): Promise<PrivacySettings> {
    return toPrivacySettings(unwrapApiResponse(await this.api.updatePrivacy(input)));
  }
}


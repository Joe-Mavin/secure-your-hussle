import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { PrivacySettings } from '../types';

export class SettingsApi {
  constructor(private readonly httpClient: HttpClient) {}

  privacy(): Promise<ApiResponse<PrivacySettings>> {
    return this.httpClient.get<PrivacySettings>('/settings/privacy');
  }

  updatePrivacy(input: PrivacySettings): Promise<ApiResponse<PrivacySettings>> {
    return this.httpClient.put<PrivacySettings, PrivacySettings>('/settings/privacy', input);
  }
}

import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { AnonymousProfile, ProfileUpdateInput } from '../types';

export class ProfileApi {
  constructor(private readonly httpClient: HttpClient) {}

  me(): Promise<ApiResponse<AnonymousProfile>> {
    return this.httpClient.get<AnonymousProfile>('/profile/me');
  }

  update(input: ProfileUpdateInput): Promise<ApiResponse<AnonymousProfile>> {
    return this.httpClient.put<AnonymousProfile, ProfileUpdateInput>('/profile/me', input);
  }
}

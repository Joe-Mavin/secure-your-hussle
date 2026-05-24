import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { DiscoveryFilters, DiscoveryProfile } from '../types';

export class DiscoveryApi {
  constructor(private readonly httpClient: HttpClient) {}

  listUsers(filters: DiscoveryFilters): Promise<ApiResponse<DiscoveryProfile[]>> {
    const query = `?verifiedOnly=${String(filters.verifiedOnly)}&minReputation=${filters.minReputation}`;
    return this.httpClient.get<DiscoveryProfile[]>(`/discovery/users${query}`);
  }
}


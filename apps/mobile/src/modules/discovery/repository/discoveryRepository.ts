import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { DiscoveryApi } from '../api/discoveryApi';
import { toDiscoveryProfile } from '../models/discoveryModels';
import type { DiscoveryFilters, DiscoveryProfile } from '../types';

export interface DiscoveryRepository {
  listUsers(filters: DiscoveryFilters): Promise<DiscoveryProfile[]>;
}

export class DiscoveryRepositoryImpl implements DiscoveryRepository {
  constructor(private readonly api: DiscoveryApi) {}

  async listUsers(filters: DiscoveryFilters): Promise<DiscoveryProfile[]> {
    return unwrapApiResponse(await this.api.listUsers(filters)).map(toDiscoveryProfile);
  }
}


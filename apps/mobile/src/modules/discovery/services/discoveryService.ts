import type { DiscoveryRepository } from '../repository/discoveryRepository';
import type { DiscoveryFilters, DiscoveryProfile } from '../types';

export interface DiscoveryService {
  browse(filters: DiscoveryFilters): Promise<DiscoveryProfile[]>;
}

export class DiscoveryServiceImpl implements DiscoveryService {
  constructor(private readonly repository: DiscoveryRepository) {}

  browse(filters: DiscoveryFilters): Promise<DiscoveryProfile[]> {
    return this.repository.listUsers(filters);
  }
}


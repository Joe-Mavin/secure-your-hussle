import type { DiscoveryRepository } from './discovery.repository.js';
import type { DiscoveryFilters, DiscoveryProfile } from './discovery.types.js';

export class DiscoveryService {
  constructor(private readonly repository: DiscoveryRepository) {}

  list(filters: DiscoveryFilters): Promise<DiscoveryProfile[]> {
    return this.repository.list(filters);
  }
}


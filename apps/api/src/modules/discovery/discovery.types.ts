import type { PublicProfile } from '@safe-accross/shared';

export interface DiscoveryFilters {
  verifiedOnly: boolean;
  minReputation: number;
}

export interface DiscoveryProfile extends PublicProfile {
  distanceLabel?: string;
}


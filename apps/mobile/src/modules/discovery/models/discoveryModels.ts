import type { DiscoveryProfile } from '../types';

export type DiscoveryProfileDto = DiscoveryProfile;

export function toDiscoveryProfile(dto: DiscoveryProfileDto): DiscoveryProfile {
  return dto;
}

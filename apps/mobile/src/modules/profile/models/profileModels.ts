import type { AnonymousProfile } from '../types';

export type AnonymousProfileDto = AnonymousProfile;

export function toAnonymousProfile(dto: AnonymousProfileDto): AnonymousProfile {
  return dto;
}

import type { PrivacySettings } from '../types';

export type PrivacySettingsDto = PrivacySettings;

export function toPrivacySettings(dto: PrivacySettingsDto): PrivacySettings {
  return dto;
}

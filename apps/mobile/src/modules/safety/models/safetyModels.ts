import type { SosEvent, TrustedContact } from '../types';

export type SosEventDto = SosEvent;
export type TrustedContactDto = TrustedContact;

export function toSosEvent(dto: SosEventDto): SosEvent {
  return dto;
}

export function toTrustedContact(dto: TrustedContactDto): TrustedContact {
  return dto;
}

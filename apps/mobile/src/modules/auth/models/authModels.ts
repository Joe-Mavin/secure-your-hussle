import type { AuthSession } from '../types';

export type AuthSessionDto = AuthSession;

export function toAuthSession(dto: AuthSessionDto): AuthSession {
  return dto;
}

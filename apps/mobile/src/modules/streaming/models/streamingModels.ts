import type { LiveSession } from '../types';

export type LiveSessionDto = LiveSession;

export function toLiveSession(dto: LiveSessionDto): LiveSession {
  return dto;
}

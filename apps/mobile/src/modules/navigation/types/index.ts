import type { RouteToken } from '@safe-accross/shared';

export interface RouteShareInput {
  latitude: number;
  longitude: number;
  precisionMeters: number;
  expiresInMinutes: number;
}

export type CreatedRouteShare = RouteToken;

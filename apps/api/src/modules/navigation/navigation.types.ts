export interface CreateRouteInput {
  ownerId: string;
  latitude: number;
  longitude: number;
  precisionMeters: number;
  expiresInMinutes: number;
  routeCiphertext: string;
  nonce: string;
}

export interface CreatedRouteShare {
  routeId: string;
  token: string;
  expiresAt: string;
}

export interface StoredRouteToken {
  routeId: string;
  tokenHash: string;
  expiresAt: Date;
}


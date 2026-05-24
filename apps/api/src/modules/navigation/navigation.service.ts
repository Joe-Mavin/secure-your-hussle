import { randomBytes } from 'node:crypto';

import type { NavigationRepository } from './navigation.repository.js';
import type { CreatedRouteShare, CreateRouteInput } from './navigation.types.js';
import { sha256 } from '../../core/security/hash.js';

export class NavigationService {
  constructor(private readonly repository: NavigationRepository) {}

  async createRouteToken(input: CreateRouteInput): Promise<CreatedRouteShare> {
    const expiresAt = new Date(Date.now() + input.expiresInMinutes * 60_000);
    const routePayload = Buffer.from(
      JSON.stringify({
        latitude: input.latitude,
        longitude: input.longitude,
        precisionMeters: input.precisionMeters,
        routeCiphertext: input.routeCiphertext,
        nonce: input.nonce,
      }),
      'utf8',
    );

    const routeId = await this.repository.createRoute(input, routePayload, expiresAt);
    const token = randomBytes(32).toString('base64url');
    await this.repository.createToken(routeId, sha256(token), expiresAt);

    return {
      routeId,
      token,
      expiresAt: expiresAt.toISOString(),
    };
  }
}


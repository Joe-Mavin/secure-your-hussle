import type { NavigationRepository } from './navigation.repository.js';
import { NavigationService } from './navigation.service.js';
import type { CreateRouteInput, StoredRouteToken } from './navigation.types.js';

class FakeNavigationRepository implements NavigationRepository {
  encryptedRoute?: Buffer;
  tokenHash?: string;

  async createRoute(_input: CreateRouteInput, encryptedRoute: Buffer): Promise<string> {
    this.encryptedRoute = encryptedRoute;
    return 'route-1';
  }

  async createToken(routeId: string, tokenHash: string, expiresAt: Date): Promise<StoredRouteToken> {
    this.tokenHash = tokenHash;
    return { routeId, tokenHash, expiresAt };
  }
}

describe('NavigationService', () => {
  it('creates a route token without storing the raw token', async () => {
    const repository = new FakeNavigationRepository();
    const service = new NavigationService(repository);

    const share = await service.createRouteToken({
      ownerId: 'user-1',
      latitude: -1.286389,
      longitude: 36.817223,
      precisionMeters: 200,
      expiresInMinutes: 30,
      routeCiphertext: 'encrypted-route',
      nonce: 'nonce',
    });

    expect(share.routeId).toBe('route-1');
    expect(share.token).toBeTruthy();
    expect(repository.tokenHash).toBeDefined();
    expect(repository.tokenHash).not.toBe(share.token);
    expect(repository.encryptedRoute?.toString('utf8')).toContain('encrypted-route');
  });
});


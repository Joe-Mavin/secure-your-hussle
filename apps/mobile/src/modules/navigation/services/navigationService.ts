import type { CryptoProvider } from '../../../core/security/cryptoProvider';
import type { NavigationRepository } from '../repository/navigationRepository';
import type { CreatedRouteShare, RouteShareInput } from '../types';

export interface NavigationService {
  createTemporaryRouteShare(input: RouteShareInput): Promise<CreatedRouteShare>;
}

export class NavigationServiceImpl implements NavigationService {
  constructor(
    private readonly repository: NavigationRepository,
    private readonly cryptoProvider: CryptoProvider,
  ) {}

  createTemporaryRouteShare(input: RouteShareInput): Promise<CreatedRouteShare> {
    return this.repository.createRouteToken({
      ...input,
      routeCiphertext: this.cryptoProvider.randomToken(64),
      nonce: this.cryptoProvider.randomToken(24),
    });
  }
}


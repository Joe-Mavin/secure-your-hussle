import type { ApiResponse } from '@safe-accross/shared';

import type { HttpClient } from '../../../core/services/httpClient';
import type { CreatedRouteShare, RouteShareInput } from '../types';

export class NavigationApi {
  constructor(private readonly httpClient: HttpClient) {}

  createRouteToken(
    input: RouteShareInput & { routeCiphertext: string; nonce: string },
  ): Promise<ApiResponse<CreatedRouteShare>> {
    return this.httpClient.post<CreatedRouteShare, RouteShareInput & { routeCiphertext: string; nonce: string }>(
      '/navigation/routes',
      input,
    );
  }
}

import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { NavigationApi } from '../api/navigationApi';
import { toCreatedRouteShare } from '../models/navigationModels';
import type { CreatedRouteShare, RouteShareInput } from '../types';

export interface NavigationRepository {
  createRouteToken(input: RouteShareInput & { routeCiphertext: string; nonce: string }): Promise<CreatedRouteShare>;
}

export class NavigationRepositoryImpl implements NavigationRepository {
  constructor(private readonly api: NavigationApi) {}

  async createRouteToken(input: RouteShareInput & { routeCiphertext: string; nonce: string }): Promise<CreatedRouteShare> {
    return toCreatedRouteShare(unwrapApiResponse(await this.api.createRouteToken(input)));
  }
}


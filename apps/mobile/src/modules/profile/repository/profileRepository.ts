import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { ProfileApi } from '../api/profileApi';
import { toAnonymousProfile } from '../models/profileModels';
import type { AnonymousProfile, ProfileUpdateInput } from '../types';

export interface ProfileRepository {
  me(): Promise<AnonymousProfile>;
  update(input: ProfileUpdateInput): Promise<AnonymousProfile>;
}

export class ProfileRepositoryImpl implements ProfileRepository {
  constructor(private readonly api: ProfileApi) {}

  async me(): Promise<AnonymousProfile> {
    return toAnonymousProfile(unwrapApiResponse(await this.api.me()));
  }

  async update(input: ProfileUpdateInput): Promise<AnonymousProfile> {
    return toAnonymousProfile(unwrapApiResponse(await this.api.update(input)));
  }
}


import type { ProfileRepository } from '../repository/profileRepository';
import type { AnonymousProfile, ProfileUpdateInput } from '../types';

export interface ProfileService {
  getProfile(): Promise<AnonymousProfile>;
  updateProfile(input: ProfileUpdateInput): Promise<AnonymousProfile>;
}

export class ProfileServiceImpl implements ProfileService {
  constructor(private readonly repository: ProfileRepository) {}

  getProfile(): Promise<AnonymousProfile> {
    return this.repository.me();
  }

  updateProfile(input: ProfileUpdateInput): Promise<AnonymousProfile> {
    return this.repository.update(input);
  }
}


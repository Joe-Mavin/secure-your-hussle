import { ApiError } from '../../core/errors/apiError.js';
import type { FieldEncryptionService } from '../../core/security/encryptionService.js';
import type { ProfileRepository } from './profile.repository.js';
import type { AnonymousProfile, ProfileUpdateInput } from './profile.types.js';

export class ProfileService {
  constructor(
    private readonly profiles: ProfileRepository,
    private readonly encryption: FieldEncryptionService,
  ) {}

  async getProfile(userId: string): Promise<AnonymousProfile> {
    const profile = await this.profiles.findByUserId(userId);
    if (!profile) {
      throw new ApiError(404, 'NOT_FOUND', 'Profile not found');
    }
    return {
      ...profile,
      bio: profile.encryptedBio ? this.encryption.decryptJson<{ bio: string }>(profile.encryptedBio).bio : undefined,
    };
  }

  updateProfile(userId: string, input: ProfileUpdateInput): Promise<AnonymousProfile> {
    return this.profiles.update(userId, {
      avatarUrl: input.avatarUrl,
      encryptedBio: input.bio ? this.encryption.encryptJson({ bio: input.bio }) : undefined,
    });
  }
}


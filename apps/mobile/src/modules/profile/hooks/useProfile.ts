import { useMutation, useQuery } from '@tanstack/react-query';

import { container } from '../../../core/services/container';
import { useProfileStore } from '../state/profileStore';
import type { ProfileUpdateInput } from '../types';

export function useProfile() {
  const setProfile = useProfileStore((state) => state.setProfile);

  const profile = useQuery({
    queryKey: ['profile', 'me'],
    queryFn: () => container.profileService.getProfile(),
  });

  const updateProfile = useMutation({
    mutationFn: (input: ProfileUpdateInput) => container.profileService.updateProfile(input),
    onSuccess: setProfile,
  });

  return { profile, updateProfile };
}


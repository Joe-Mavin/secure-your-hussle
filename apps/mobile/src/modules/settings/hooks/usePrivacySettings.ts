import { useMutation, useQuery } from '@tanstack/react-query';

import { container } from '../../../core/services/container';
import { useSettingsStore } from '../state/settingsStore';
import type { PrivacySettings } from '../types';

export function usePrivacySettings() {
  const localPrivacy = useSettingsStore((state) => state.privacy);
  const setPrivacy = useSettingsStore((state) => state.setPrivacy);

  const privacy = useQuery({
    queryKey: ['settings', 'privacy'],
    queryFn: () => container.settingsService.getPrivacy(),
  });

  const updatePrivacy = useMutation({
    mutationFn: (input: PrivacySettings) => container.settingsService.updatePrivacy(input),
    onSuccess: setPrivacy,
  });

  return { localPrivacy, privacy, updatePrivacy };
}


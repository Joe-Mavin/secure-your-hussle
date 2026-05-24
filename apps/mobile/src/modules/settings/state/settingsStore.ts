import { create } from 'zustand';

import type { PrivacySettings } from '../types';

interface SettingsState {
  privacy: PrivacySettings;
  setPrivacy: (privacy: PrivacySettings) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  privacy: {
    darkMode: true,
    hideDiscoveryDistance: true,
    allowScreenshots: false,
    defaultMessageTtlMinutes: 30,
  },
  setPrivacy: (privacy) => set({ privacy }),
}));


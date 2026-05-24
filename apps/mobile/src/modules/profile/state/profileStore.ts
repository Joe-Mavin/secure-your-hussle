import { create } from 'zustand';

import type { AnonymousProfile } from '../types';

interface ProfileState {
  profile: AnonymousProfile | null;
  setProfile: (profile: AnonymousProfile) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
}));


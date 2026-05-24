import { create } from 'zustand';

interface HomeState {
  safetyModeEnabled: boolean;
  setSafetyModeEnabled: (enabled: boolean) => void;
}

export const useHomeStore = create<HomeState>((set) => ({
  safetyModeEnabled: true,
  setSafetyModeEnabled: (enabled) => set({ safetyModeEnabled: enabled }),
}));


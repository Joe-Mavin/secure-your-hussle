import { create } from 'zustand';

interface SafetyState {
  sosArmed: boolean;
  setSosArmed: (armed: boolean) => void;
}

export const useSafetyStore = create<SafetyState>((set) => ({
  sosArmed: true,
  setSosArmed: (armed) => set({ sosArmed: armed }),
}));


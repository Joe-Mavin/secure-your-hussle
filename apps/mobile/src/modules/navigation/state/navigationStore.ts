import { create } from 'zustand';

interface SecureNavigationState {
  lastToken: string | null;
  setLastToken: (token: string) => void;
}

export const useSecureNavigationStore = create<SecureNavigationState>((set) => ({
  lastToken: null,
  setLastToken: (token) => set({ lastToken: token }),
}));


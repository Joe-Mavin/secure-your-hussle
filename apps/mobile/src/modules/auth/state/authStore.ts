import type { AuthTokens } from '@safe-accross/shared';
import { create } from 'zustand';

import type { AuthUser } from '../types';

interface AuthState {
  hasBootstrapped: boolean;
  user: AuthUser | null;
  tokens: AuthTokens | null;
  setBootstrapped: (value: boolean) => void;
  setTokens: (tokens: AuthTokens, user: AuthUser) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  hasBootstrapped: false,
  user: null,
  tokens: null,
  setBootstrapped: (value) => set({ hasBootstrapped: value }),
  setTokens: (tokens, user) => set({ tokens, user }),
  clearSession: () => set({ tokens: null, user: null }),
}));


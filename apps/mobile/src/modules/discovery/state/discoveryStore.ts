import { create } from 'zustand';

import type { DiscoveryFilters } from '../types';

interface DiscoveryState {
  filters: DiscoveryFilters;
  setVerifiedOnly: (verifiedOnly: boolean) => void;
}

export const useDiscoveryStore = create<DiscoveryState>((set) => ({
  filters: {
    verifiedOnly: true,
    minReputation: 10,
  },
  setVerifiedOnly: (verifiedOnly) =>
    set((state) => ({
      filters: {
        ...state.filters,
        verifiedOnly,
      },
    })),
}));


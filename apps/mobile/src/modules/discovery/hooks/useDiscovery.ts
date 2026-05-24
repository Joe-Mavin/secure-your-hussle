import { useQuery } from '@tanstack/react-query';

import { container } from '../../../core/services/container';
import { useDiscoveryStore } from '../state/discoveryStore';

export function useDiscovery() {
  const filters = useDiscoveryStore((state) => state.filters);
  const setVerifiedOnly = useDiscoveryStore((state) => state.setVerifiedOnly);

  const profiles = useQuery({
    queryKey: ['discovery', filters],
    queryFn: () => container.discoveryService.browse(filters),
  });

  return { filters, setVerifiedOnly, profiles };
}


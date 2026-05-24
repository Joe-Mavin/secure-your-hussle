import { useMutation, useQuery } from '@tanstack/react-query';

import { container } from '../../../core/services/container';

export function useSafety() {
  const contacts = useQuery({
    queryKey: ['safety', 'trusted-contacts'],
    queryFn: () => container.safetyService.trustedContacts(),
  });

  const triggerSos = useMutation({
    mutationFn: () =>
      container.safetyService.triggerSos({
        message: 'SOS triggered from Safe Accross.',
        includeLocation: true,
      }),
  });

  return { contacts, triggerSos };
}


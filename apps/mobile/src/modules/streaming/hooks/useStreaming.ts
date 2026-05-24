import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { container } from '../../../core/services/container';
import { useStreamingStore } from '../state/streamingStore';

export function useStreaming() {
  const queryClient = useQueryClient();
  const privacyMode = useStreamingStore((state) => state.privacyMode);
  const setPrivacyMode = useStreamingStore((state) => state.setPrivacyMode);

  const sessions = useQuery({
    queryKey: ['streaming', 'sessions'],
    queryFn: () => container.streamingService.listSessions(),
  });

  const create = useMutation({
    mutationFn: () => container.streamingService.createSession({ priceCents: 50000, privacyMode }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['streaming', 'sessions'] });
    },
  });

  return { privacyMode, setPrivacyMode, sessions, create };
}


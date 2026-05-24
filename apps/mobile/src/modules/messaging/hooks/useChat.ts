import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { SAFETY_CONSTANTS } from '../../../core/constants/safety';
import { container } from '../../../core/services/container';
import { minutesFromNow } from '../../../core/utilities/date';
import type { SendMessageInput } from '../types';

export function useChat(roomId: string, recipientPublicKey: string) {
  const queryClient = useQueryClient();

  const messages = useQuery({
    queryKey: ['messages', roomId],
    queryFn: () => container.messagingService.messages(roomId),
  });

  const send = useMutation({
    mutationFn: (plaintext: string) => {
      const input: SendMessageInput = {
        roomId,
        recipientPublicKey,
        plaintext,
        expiresAt: minutesFromNow(SAFETY_CONSTANTS.defaultMessageTtlMinutes),
      };
      return container.messagingService.sendEncryptedMessage(input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['messages', roomId] });
    },
  });

  return { messages, send };
}


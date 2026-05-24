import { z } from 'zod';

export const sendMessageSchema = z.object({
  roomId: z.string().uuid(),
  recipientPublicKey: z.string().min(32),
  plaintext: z.string().min(1).max(2000),
  expiresAt: z.string().datetime(),
});


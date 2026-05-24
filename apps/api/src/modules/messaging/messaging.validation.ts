import { z } from 'zod';

export const encryptedMessageSchema = z.object({
  ciphertext: z.string().min(10),
  nonce: z.string().min(10),
  keyVersion: z.number().int().positive(),
  expiresAt: z.string().datetime(),
});

export const roomIdParamSchema = z.object({
  roomId: z.string().uuid(),
});


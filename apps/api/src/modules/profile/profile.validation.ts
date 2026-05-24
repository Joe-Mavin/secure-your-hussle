import { z } from 'zod';

export const profileUpdateSchema = z.object({
  avatarUrl: z.string().url().optional(),
  bio: z.string().max(160).optional(),
});


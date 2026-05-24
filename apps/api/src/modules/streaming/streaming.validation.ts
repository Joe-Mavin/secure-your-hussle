import { z } from 'zod';

export const createLiveSessionSchema = z.object({
  priceCents: z.number().int().min(100).max(100_000_000),
  privacyMode: z.enum(['audio_first', 'blurred_video', 'video']),
});


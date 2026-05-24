import { z } from 'zod';

export const createLiveSessionSchema = z.object({
  priceCents: z.number().int().min(100),
  privacyMode: z.enum(['audio_first', 'blurred_video', 'video']),
});

